# InfraGuard Quotes

Local quotes app using Docker Compose and Terraform.

![Demo](./docs/demo.gif)

## Getting Started

Install Docker Desktop and start it. For Terraform, also install Terraform with

```powershell
winget install --id Hashicorp.Terraform --exact
```

## Architecture

![InfraGuard architecture](docs/image.png)

## Run with Docker Compose

From the project root

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
docker compose up -d --build
```

Open http://localhost:8080. To stop

```powershell
docker compose down
```

## Run with Terraform

From the project root

```powershell
cd infra
terraform init
terraform plan
terraform apply
```

Review the plan and type `yes` when prompted. Open http://localhost:8080.

After editing service code, rebuild with `terraform apply -replace=docker_image.api` or `terraform apply -replace=docker_image.web`. Review the plan before confirming.

Check the network and URL

```powershell
docker network ls
terraform output app_url
```

To remove the resources and recreate them

```powershell
terraform destroy
terraform apply
```

Destroy also deletes the local database volume. Stop Compose before using Terraform to avoid a port conflict.

## What I learned

- Terraform creates Docker resources from configuration files.
- `plan` previews changes, `apply` creates them, and `destroy` removes them.
- Variables hold settings such as ports and image tags.

## Demo

Run `./docs/demo.ps1` from the project root for the interactive demo. See the [60-second recording guide](docs/demo.md).
