variable "app_port" {
  description = "Host port for the local app gateway."
  type        = number
  default     = 8080

}

variable "api_tag" {
  description = "Tag for the locally built quotes API image."
  type        = string
  default     = "prod"
}

variable "web_tag" {
  description = "Tag for the locally built web image."
  type        = string
  default     = "prod"
}

variable "gateway_tag" {
  description = "Tag for the locally built gateway image."
  type        = string
  default     = "prod"
}

variable "docker_host" {
  description = "Optional Docker endpoint. Null uses the provider default."
  type        = string
  default     = null
}

variable "db_password" {
  description = "Password for the disposable local demo database."
  type        = string
  sensitive   = true
  default     = "local-demo-password"
}
