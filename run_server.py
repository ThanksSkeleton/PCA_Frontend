import os
import sys


if __name__ == "__main__":
    os.execl(sys.executable, sys.executable, "-m", "http.server", "8235", "--bind", "127.0.0.1")
