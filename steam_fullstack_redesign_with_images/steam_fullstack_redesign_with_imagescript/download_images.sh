#!/usr/bin/env bash
set -e
mkdir -p assets/images
echo "Downloading official header images from Steam CDN..."
curl -L -o assets/images/game1.jpg "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg"
curl -L -o assets/images/game2.jpg "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg"
curl -L -o assets/images/game3.jpg "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg"
curl -L -o assets/images/game4.jpg "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/header.jpg"
curl -L -o assets/images/game5.jpg "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg"
curl -L -o assets/images/game6.jpg "https://cdn.cloudflare.steamstatic.com/steam/apps/252950/header.jpg"
echo "Done. Images saved to assets/images/"
