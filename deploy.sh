#!/bin/bash

# Script de déploiement pour Ubuntu Server
# À exécuter avec les droits sudo

echo "=== Déploiement de l'application COUPE ==="

# Mise à jour du système
echo "Mise à jour du système..."
sudo apt update && sudo apt upgrade -y

# Installation de Node.js
echo "Installation de Node.js..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Installation de PostgreSQL
echo "Installation de PostgreSQL..."
sudo apt install -y postgresql postgresql-contrib

# Configuration de PostgreSQL
echo "Configuration de PostgreSQL..."
sudo -u postgres createuser coupe_user
sudo -u postgres createdb coupe_db
sudo -u postgres psql -c "ALTER USER coupe_user PASSWORD 'coupe_password';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE coupe_db TO coupe_user;"

# Installation de Docker (optionnel)
echo "Installation de Docker..."
sudo apt install -y apt-transport-https ca-certificates curl gnupg lsb-release
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Installation de Nginx
echo "Installation de Nginx..."
sudo apt install -y nginx

# Configuration du firewall
echo "Configuration du firewall..."
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw --force enable

echo "=== Déploiement terminé ==="
echo "Vous pouvez maintenant :"
echo "1. Cloner votre repository Git"
echo "2. Configurer les variables d'environnement"
echo "3. Démarrer l'application avec Docker Compose ou directement"
echo "4. Configurer Nginx pour le reverse proxy"