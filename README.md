# DevSecOps Demo — GitHub end-to-end

Aplicación de ejemplo **ya containerizada** para demostrar un flujo **DevSecOps completo con GitHub**: integración y despliegue continuo, seguridad integrada (shift-left), trazabilidad y despliegue a Kubernetes.

Pensada para una demo de **1 hora** en el contexto de una evaluación de plataforma DevSecOps.

---

## Qué incluye

| Área | Componente | Archivo |
|---|---|---|
| Aplicación | API REST Node.js + Express | `src/` |
| Pruebas | Tests automatizados (node:test + supertest) | `test/` |
| Contenedor | Imagen multi-stage, usuario no-root, healthcheck | `Dockerfile` |
| CI | Build + Lint + Test en cada PR | `.github/workflows/ci.yml` |
| Empaquetado | Build y push de imagen a GHCR | `.github/workflows/docker-publish.yml` |
| Seguridad (SAST) | CodeQL — GitHub Advanced Security | `.github/workflows/codeql.yml` |
| Despliegue | Deploy a Kubernetes con environment/aprobación | `.github/workflows/deploy.yml` |
| Cadena de suministro | Dependabot (npm, actions, docker) | `.github/dependabot.yml` |
| Kubernetes | Deployment, Service, Ingress | `k8s/` |

---

## La API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Info del servicio |
| GET | `/health` | Liveness/readiness (usado por Kubernetes) |
| GET | `/api/products` | Lista de productos |
| GET | `/api/products/:id` | Producto por id |

---

## Ejecutar localmente

```bash
npm ci
npm test        # pruebas
npm start       # http://localhost:3000
```

Con contenedor:

```bash
docker build -t devsecops-demo .
docker run -p 3000:3000 devsecops-demo
```

---

## Guion sugerido de la demo (1 hora)

1. **Ciclo de vida (Kubernetes)** — recorrer repo, `Dockerfile` y manifiestos `k8s/`.
2. **Integración DevOps / CI** — abrir un Pull Request y ver `ci.yml` corriendo (build, lint, test).
3. **Automatización CI/CD** — merge a `main` dispara `docker-publish.yml` → imagen en GHCR.
4. **Seguridad y calidad** — pestaña *Security*: CodeQL, Dependabot, secret scanning, branch protection.
5. **Observabilidad / trazabilidad** — logs de Actions, environments, deployment history, job summaries.
6. **DevEx** — GitHub Copilot para explicar código, generar un test o corregir un hallazgo.
7. **Administración y escalabilidad** — organizaciones, teams, permisos, runners, audit log.
8. **Integraciones** — Marketplace, webhooks, APIs (Teams, Jira, Slack, Azure, Terraform, SonarQube).
9. **Despliegue a Kubernetes** — ejecutar `deploy.yml` (environment `production`) y mostrar aprobación + rollout.

> Nota: el workflow de despliegue corre en modo visual por defecto. Para desplegar contra un clúster real (AKS/EKS/on-prem), cargar el secret `KUBE_CONFIG` (kubeconfig en base64) y sustituir `OWNER` en `k8s/deployment.yaml` por el owner del repositorio.

---

## Licencia

MIT
