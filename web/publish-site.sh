#!/bin/bash

npm run build && . ../.env && export SSHPASS && sshpass -e ssh "$IONOS_USERNAME"@"$IONOS_SERVER" -t 'rm -rf /home/www/web/assets/*' && sshpass -e scp -r dist/* "$IONOS_USERNAME@$IONOS_SERVER":/home/www/web/