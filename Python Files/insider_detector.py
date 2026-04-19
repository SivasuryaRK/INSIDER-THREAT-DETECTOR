import os
import json
import time
import psutil
import socket
import platform
import re
from datetime import datetime

# --- CONFIGURATION ---

OUTPUT_FILE = "insider_log.json"

# Anonymizer / suspicious keywords
ANONYMIZER_KEYWORDS = [
    "tor", "openvpn", "tunnel", "proxy", "sshpass",
    "anonsurf", "tails", "i2p", "whonix", "vpn", "chrome"
]

# Browser incognito/private flags
INC_PRIVATE_FLAGS = ["--incognito", "--private", "--headless"]

# Safe / known processes to ignore
SAFE_PROCESSES = [
    "python.exe", "python", "chrome.exe", "msedge.exe",
    "firefox.exe", "code.exe", "explorer.exe", "system", "svchost.exe"
]

# --- UTILITY FUNCTIONS ---

def make_entry(activity, application, status, extra=None):
    """Create a structured JSON entry."""
    entry = {
        "employee_id": "LOCAL",
        "name": "Unknown",
        "role": "User",
        "device": socket.gethostname(),
        "activity": activity,
        "application": application,
        "timestamp": datetime.now().isoformat(),
        "status": status
    }
    if extra:
        entry.update(extra)
    return entry


def log_activity(entry):
    """Append log entries into insider_log.json."""
    logs = []
    if os.path.exists(OUTPUT_FILE):
        with open(OUTPUT_FILE, "r", encoding="utf-8") as f:
            try:
                logs = json.load(f)
            except json.JSONDecodeError:
                logs = []

    logs.append(entry)
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(logs, f, indent=4)


def _is_browser(name, cmdline):
    """Check if process is a known browser."""
    browsers = ["chrome", "firefox", "edge", "brave"]
    return any(b in name for b in browsers)


# --- CORE MONITORING LOGIC ---

def check_processes():
    """Scan running processes for suspicious or anonymous behavior."""
    suspicious = []

    for proc in psutil.process_iter(attrs=["pid", "name", "cmdline", "username"]):
        try:
            name = (proc.info.get("name") or "").lower()
            cmdline_list = proc.info.get("cmdline") or []
            cmdline = " ".join(cmdline_list).lower()
            combined = f"{name} {cmdline}"

            # Skip safe or self processes
            if name in SAFE_PROCESSES or "insider_detector" in combined:
                continue

            # --- Detect anonymizer tools (avoid false "tor" in "detector") ---
            for keyword in ANONYMIZER_KEYWORDS:
                if re.search(rf"(?<![a-zA-Z]){re.escape(keyword)}(?![a-zA-Z])", combined):
                    suspicious.append((proc, keyword, combined))
                    break

            # --- Detect browsers in private/incognito/headless mode ---
            if _is_browser(name, cmdline):
                for flag in INC_PRIVATE_FLAGS:
                    if flag in cmdline:
                        suspicious.append((proc, f"browser-flag:{flag}", combined))
                        break

        except (psutil.NoSuchProcess, psutil.AccessDenied):
            continue

    # --- Log results ---
    for proc, why, combined in suspicious:
        try:
            status = "Anonymous" if any(k in why for k in ANONYMIZER_KEYWORDS) else "Suspicious"
            entry = make_entry(
                activity=f"Suspicious process detected ({why})",
                application=proc.info.get("name") or "unknown",
                status=status,
                extra={
                    "pid": proc.pid,
                    "cmdline": proc.info.get("cmdline"),
                    "username": proc.info.get("username")
                }
            )
            log_activity(entry)
        except Exception:
            continue


def system_overview():
    """Create one-time entry about system state."""
    entry = make_entry(
        activity="System startup monitoring initiated",
        application="insider_detector",
        status="OK",
        extra={
            "os": platform.system(),
            "version": platform.version(),
            "release": platform.release()
        }
    )
    log_activity(entry)


# --- MAIN LOOP ---

if __name__ == "__main__":
    print("[INFO] Insider activity monitor started...")
    system_overview()

    while True:
        check_processes()
        time.sleep(10)  # scan every 10 seconds
