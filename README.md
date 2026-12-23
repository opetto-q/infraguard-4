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

## Internship

This project was built during the remote [DevOps internship](https://www.skill-me-intern.in/internships/devops?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe DevOps internship](https://img.shields.io/static/v1?label=SkillMe&message=DevOps%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=607)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=607

## What I learned

- Terraform creates Docker resources from configuration files.
- `plan` previews changes, `apply` creates them, and `destroy` removes them.
- Variables hold settings such as ports and image tags.
