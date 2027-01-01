#!/bin/sh
set -eu

FROM="${OSSIFY_DOWNLOAD:-https://github.com/3arnv/ossify-site/releases/latest/download}"
TO="${OSSIFY_INSTALL_DIR:-$HOME/.local/share/ossify}"
BIN="${OSSIFY_BIN_DIR:-$HOME/.local/bin}"

stop() { printf 'ossify: %s\n' "$1" >&2; exit 1; }
has() { command -v "$1" >/dev/null 2>&1; }

case "$(uname -s)" in
  Linux) os=linux ;;
  Darwin) os=macos ;;
  *) stop "this script is for Mac and Linux. On Windows, get the installer from https://tryossify.com/docs.html#install" ;;
esac
case "$(uname -m)" in
  x86_64|amd64) cpu=x64 ;;
  arm64|aarch64) cpu=arm64 ;;
  *) stop "Ossify does not run on this kind of processor: $(uname -m)" ;;
esac
if [ "$os" = macos ] && [ "$cpu" = x64 ]; then
  [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = 1 ] && cpu=arm64 || stop "Ossify needs a Mac with an Apple chip (M1 or newer). On an Intel Mac, use Docker: https://tryossify.com/docs.html#docker"
fi
if [ "$os" = linux ] && has ldd && ldd --version 2>&1 | grep -qi musl; then
  stop "Ossify does not run on Alpine Linux. Use Docker: https://tryossify.com/docs.html#docker"
fi

for tool in tar gzip awk; do has "$tool" || stop "this needs $tool. Install it, then run this again"; done

name="ossify-small-$os-$cpu.tar.gz"
[ -z "${OSSIFY_FULL:-}" ] || name="ossify-$os-$cpu.tar.gz"
case "$TO" in ""|/|"$HOME"|"$HOME/") stop "pick a folder of its own for OSSIFY_INSTALL_DIR" ;; esac
mkdir -p "$(dirname "$TO")" "$BIN"
work="$(mktemp -d "$(dirname "$TO")/.ossify-new.XXXXXX")"
trap 'rm -rf "$work"' EXIT
trap 'exit 1' INT TERM

get() {
  if has curl; then curl -fL --retry 3 --progress-bar "$1" -o "$2"
  elif has wget; then wget -O "$2" "$1"
  else stop "this needs curl or wget"; fi
}

printf 'Getting Ossify for %s %s \n' "$os" "$cpu"
get "$FROM/$name" "$work/$name" || stop "could not download $FROM/$name"
get "$FROM/SHA256SUMS" "$work/sums" 2>/dev/null || stop "could not download the checksums"
want="$(awk -v n="$name" '$2 == n || $2 == "*" n { print $1 }' "$work/sums")"
if has sha256sum; then got="$(sha256sum "$work/$name" | cut -d' ' -f1)"; else got="$(shasum -a 256 "$work/$name" | cut -d' ' -f1)"; fi
[ -n "$want" ] && [ "$want" = "$got" ] || stop "the download does not match its checksum, so nothing was installed. Try again"

tar -xzf "$work/$name" -C "$work"
"$work/ossify/ossify" --version >/dev/null || stop "the program does not start on this computer. Please email hello@tryossify.com"
if [ -e "$TO" ]; then
  [ -f "$TO/ossify" ] || stop "$TO exists and is not Ossify, so it was left alone"
  mv "$TO" "$work/old"
fi
mv "$work/ossify" "$TO"
ln -sf "$TO/ossify" "$BIN/ossify"
printf 'Installed %s\n' "$("$BIN/ossify" --version)"

case ":$PATH:" in
  *":$BIN:"*) ;;
  *)
    case "${SHELL:-}" in */zsh) rc="$HOME/.zshrc" ;; */bash) [ "$os" = macos ] && rc="$HOME/.bash_profile" || rc="$HOME/.bashrc" ;; *) rc="$HOME/.profile" ;; esac
    line="export PATH=\"$BIN:\$PATH\""
    if [ -z "${OSSIFY_NO_PATH:-}" ] && ! grep -qsF "$line" "$rc"; then printf '\n%s\n' "$line" >> "$rc"; printf 'Added %s to your PATH in %s, for new terminals\n' "$BIN" "$rc"; fi ;;
esac
if [ -n "${OSSIFY_NO_START:-}" ]; then printf '\nOpen it with:\n\n  %s/ossify\n\n' "$BIN"; else printf '\n'; "$BIN/ossify"; fi
