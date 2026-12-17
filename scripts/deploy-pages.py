#!/usr/bin/env python3
"""Deploy the static export (out/) to Cloudflare Pages project `krnt-site`
via the Direct Upload API.

Build first:
  STATIC_EXPORT=1 npm run build            # production
  STATIC_EXPORT=1 NEXT_PUBLIC_PREVIEW=1 npm run build   # noindex preview
Then:
  python3 scripts/deploy-pages.py [branch] [commit_message]

Auth: the custom.cloudflare connector credential (Secure Vault surrogate)
for account-level calls; the short-lived Pages upload JWT for asset calls.
The raw API token never appears here. Requires: pip install blake3.
"""
import base64
import json
import mimetypes
import os
import sys
import urllib.request
import uuid

sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
sys.path.insert(0, os.path.expanduser("~/workspace/karnet/telegram-bot/serverless/deploy"))
from dynamic_credentials import add_surrogate_to_request, read_json_response  # noqa: E402
from blake3 import blake3  # noqa: E402

BASE = "https://api.cloudflare.com/client/v4"
ACCOUNT = "dee4b3c7d7946a6dd442f664472670a4"
PROJECT = "krnt-site"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "out")


def api(method, path, body=None, content_type="application/json", jwt=None):
    req = urllib.request.Request(BASE + path, data=body, method=method)
    if body is not None:
        req.add_header("Content-Type", content_type)
    if jwt:
        req.add_header("Authorization", f"Bearer {jwt}")
    else:
        add_surrogate_to_request(req, "custom.cloudflare", allowed_hosts=["api.cloudflare.com"])
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            return read_json_response(resp)
    except urllib.error.HTTPError as exc:
        return read_json_response(exc)


def asset_hash(content_b64: str, ext: str) -> str:
    # Wrangler-compatible Pages asset hash: blake3(base64 + extension), 32 hex chars.
    return blake3((content_b64 + ext).encode()).hexdigest()[:32]


def collect_files():
    files = []
    for dirpath, _dirs, names in os.walk(OUT):
        for name in names:
            full = os.path.join(dirpath, name)
            rel = "/" + os.path.relpath(full, OUT).replace(os.sep, "/")
            files.append((rel, full))
    return sorted(files)


def main():
    branch = sys.argv[1] if len(sys.argv) > 1 else "main"
    message = sys.argv[2] if len(sys.argv) > 2 else "krnt.in additive SEO upgrade"
    if not os.path.isdir(OUT):
        print("out/ not found — run the static export build first", file=sys.stderr)
        return 1

    files = collect_files()
    print(f"{len(files)} files to deploy")

    tok = api("GET", f"/accounts/{ACCOUNT}/pages/projects/{PROJECT}/upload-token")
    if not tok.get("success"):
        print("upload-token failed:", json.dumps(tok.get("errors")), file=sys.stderr)
        return 1
    jwt = tok["result"]["jwt"]

    manifest = {}
    payloads = []
    for rel, full in files:
        data = open(full, "rb").read()
        b64 = base64.b64encode(data).decode()
        ext = rel.rsplit(".", 1)[-1].lower() if "." in rel else ""
        h = asset_hash(b64, ext)
        manifest[rel] = h
        ctype = mimetypes.guess_type(full)[0] or "application/octet-stream"
        payloads.append({"key": h, "value": b64, "metadata": {"contentType": ctype}, "base64": True})

    # Ask which hashes the server still needs (dedupes re-deploys).
    # If check-hashes is unavailable, upload everything (upload is idempotent).
    hashes = list({p["key"] for p in payloads})
    missing = set(hashes)
    try:
        found_missing = set()
        ok = True
        for i in range(0, len(hashes), 1000):
            res = api("POST", "/pages/assets/check-hashes", json.dumps({"hashes": hashes[i:i + 1000]}).encode(), jwt=jwt)
            if not res.get("success"):
                ok = False
                break
            found_missing |= set(res["result"])
        if ok:
            missing = found_missing
    except Exception as exc:  # noqa: BLE001
        print(f"check-hashes unavailable ({exc}); uploading all assets")
    todo = [p for p in payloads if p["key"] in missing]
    print(f"uploading {len(todo)} new assets ({len(payloads) - len(todo)} already present)")

    BATCH = 40
    for i in range(0, len(todo), BATCH):
        batch = todo[i:i + BATCH]
        res = api("POST", "/pages/assets/upload", json.dumps(batch).encode(), jwt=jwt)
        if not res.get("success"):
            print("asset upload failed:", json.dumps(res.get("errors")), file=sys.stderr)
            return 1
        print(f"  uploaded {min(i + BATCH, len(todo))}/{len(todo)}")

    res = api("POST", "/pages/assets/upsert-hashes", json.dumps({"hashes": hashes}).encode(), jwt=jwt)
    if not res.get("success"):
        print("upsert-hashes failed:", json.dumps(res.get("errors")), file=sys.stderr)
        return 1

    boundary = uuid.uuid4().hex
    parts = []
    for name, value in [("manifest", json.dumps(manifest)), ("branch", branch), ("commit_message", message)]:
        parts.append(
            f"--{boundary}\r\nContent-Disposition: form-data; name=\"{name}\"\r\n\r\n{value}\r\n".encode()
        )
    parts.append(f"--{boundary}--\r\n".encode())
    body = b"".join(parts)
    res = api(
        "POST",
        f"/accounts/{ACCOUNT}/pages/projects/{PROJECT}/deployments",
        body,
        content_type=f"multipart/form-data; boundary={boundary}",
    )
    if not res.get("success"):
        print("deployment failed:", json.dumps(res.get("errors")), file=sys.stderr)
        return 1
    dep = res["result"]
    print("deployment:", dep.get("id"))
    print("url:", dep.get("url"))
    print("environment:", dep.get("environment"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
