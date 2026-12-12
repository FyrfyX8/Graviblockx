import tkinter as tk
from tkinter import filedialog, messagebox
import subprocess
import platform
import sys
import os
from pathlib import Path
from tkinter.filedialog import askopenfilename

root = tk.Tk()
root.withdraw()

if getattr(sys, "frozen", False):
    RESOURCE_DIR = Path(sys._MEIPASS)
else:
    RESOURCE_DIR = Path(__file__).resolve().parent

REQUIREMENTS_PATH = RESOURCE_DIR / "graviblockx_requirements.txt"

if platform.system() == "Windows":
    UV = RESOURCE_DIR / "tools" / "uv.exe"
    DATA_PATH = Path(os.environ["LOCALAPPDATA"]) / "Graviblockx Launcher"
    VENV_PATH = DATA_PATH / ".venv"
    PYTHON = VENV_PATH / "Scripts" / "python.exe"

elif platform.system() == "Linux":
    UV = RESOURCE_DIR / "tools" / "uv"
    DATA_PATH = Path.home() / ".local" / "share" / "Graviblockx Launcher"
    VENV_PATH = DATA_PATH / ".venv"
    PYTHON = VENV_PATH / "bin" / "python"

elif platform.system() == "Darwin":
    UV = RESOURCE_DIR / "tools" / "uv"
    DATA_PATH = Path.home() / "Library" / "Application Support" / "Graviblockx Launcher"
    VENV_PATH = DATA_PATH / ".venv"
    PYTHON = VENV_PATH / "bin" / "python"

else:
    raise RuntimeError(f"Unsupported operating system: {platform.system()}")

DATA_PATH.mkdir(parents=True, exist_ok=True)

if platform.system() != "Windows":
    UV.chmod(UV.stat().st_mode | 0o111)

def run_graviblockx_script():
    # create venv if it doesn't exist yet
    if not PYTHON.exists():
        subprocess.run([
            str(UV),
            "venv",
            "--python",
            "3.12",
            DATA_PATH / ".venv"
        ], check=True)
    # install packed requirements
    subprocess.run([
        str(UV),
        "pip",
        "install",
        "--python", str(PYTHON),
        "-r", str(REQUIREMENTS_PATH)
    ], check=True)
    # request user file, could be a Python script or requirements.txt
    user_file = Path(filedialog.askopenfilename(filetypes=[("Graviblockx Script", "*.py"),
                                                           ("requirements.txt", "*.txt")],
                                           title="select Graviblockx script or requirements.txt"))

    if not user_file.is_file():
        return
    elif user_file.suffix == ".txt":
        subprocess.call([
            str(UV),
            "pip",
            "install",
            "--python", str(PYTHON),
            "-r", str(user_file)
        ])

        user_script = Path(filedialog.askopenfilename(filetypes=[("Graviblockx Script", "*.py"),],
                                           title="select Graviblockx script"))
    else:
        user_script = user_file

    if not user_script.is_file():
        return

    subprocess.call([
        str(PYTHON),
        str(user_script),
    ])

if __name__ == "__main__":
    run_graviblockx_script()