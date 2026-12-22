provider "docker" {
  host = var.docker_host
}

resource "docker_network" "app" {
  name   = "infraguard"
  driver = "bridge"
}

resource "docker_volume" "database" {
  name = "infraguard-db"
}

resource "docker_image" "postgres" {
  name         = "postgres:19-alpine"
  keep_locally = true
}

resource "docker_image" "api" {
  name = "infraguard-quotes-api:${var.api_tag}"
  build {
    context = "${path.module}/../quotes-api"
    target  = "prod"
  }
}

resource "docker_image" "web" {
  name = "infraguard-web:${var.web_tag}"
  build {
    context = "${path.module}/../web"
    target  = "prod"
  }
}

resource "docker_image" "gateway" {
  name = "infraguard-gateway:${var.gateway_tag}"
  build {
    context    = "${path.module}/../nginx"
    dockerfile = "Dockerfile.terraform"
  }
}

resource "docker_container" "database" {
  name  = "infraguard-db"
  image = docker_image.postgres.image_id
  env = [
    "POSTGRES_USER=quotes",
    "POSTGRES_PASSWORD=${var.db_password}",
    "POSTGRES_DB=quotes"
  ]
  networks_advanced {
    name    = docker_network.app.name
    aliases = ["db"]
  }
  volumes {
    volume_name    = docker_volume.database.name
    container_path = "/var/lib/postgresql"
  }
  upload {
    file        = "/docker-entrypoint-initdb.d/01-schema.sql"
    source      = "${path.module}/../db/init/01-schema.sql"
    source_hash = filesha256("${path.module}/../db/init/01-schema.sql")
  }
  upload {
    file        = "/docker-entrypoint-initdb.d/02-seed.sql"
    source      = "${path.module}/../db/init/02-seed.sql"
    source_hash = filesha256("${path.module}/../db/init/02-seed.sql")
  }
  healthcheck {
    test         = ["CMD", "pg_isready", "-h", "127.0.0.1", "-U", "quotes", "-d", "quotes"]
    interval     = "2s"
    timeout      = "3s"
    retries      = 30
    start_period = "5s"
  }
  wait         = true
  wait_timeout = 120
}

resource "docker_container" "api" {
  name  = "infraguard-api"
  image = docker_image.api.image_id
  env = [
    "PORT=5000",
    "DATABASE_URL=postgresql://quotes:${urlencode(var.db_password)}@db:5432/quotes"
  ]
  networks_advanced {
    name    = docker_network.app.name
    aliases = ["quotes-api"]
  }
  healthcheck {
    test         = ["CMD", "node", "-e", "fetch('http://127.0.0.1:5000/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]
    interval     = "2s"
    timeout      = "3s"
    retries      = 30
    start_period = "5s"
  }
  wait         = true
  wait_timeout = 90
  depends_on   = [docker_container.database]
}

resource "docker_container" "web" {
  name  = "infraguard-web"
  image = docker_image.web.image_id
  networks_advanced {
    name    = docker_network.app.name
    aliases = ["web"]
  }
  healthcheck {
    test         = ["CMD", "wget", "-q", "--spider", "http://127.0.0.1:3000/health"]
    interval     = "2s"
    timeout      = "3s"
    retries      = 30
    start_period = "3s"
  }
  wait         = true
  wait_timeout = 90
}

resource "docker_container" "gateway" {
  name  = "infraguard-gateway"
  image = docker_image.gateway.image_id
  networks_advanced {
    name = docker_network.app.name
  }
  ports {
    internal = 80
    external = var.app_port
    ip       = "127.0.0.1"
  }
  depends_on = [docker_container.api, docker_container.web]
}
