import os
import sys

from generate_pages import OUTPUT, generate


if __name__ == "__main__":
    generate()
    os.execl(sys.executable, sys.executable, "-m", "http.server", "8235",
             "--bind", "127.0.0.1", "--directory", str(OUTPUT))
