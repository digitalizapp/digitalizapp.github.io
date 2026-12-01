# Digitaliza — como publicar com o seu domínio

Esta pasta é o site completo. Não precisa de servidor nem de banco de dados: é só hospedar os arquivos.

## 1. Subir para o GitHub
1. Crie uma conta em github.com (grátis) e entre nela.
2. Clique em **New repository**. Nome: `digitaliza`. Deixe **Public** (no plano gratuito, o GitHub Pages só funciona em repositório público). Clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file**.
4. Arraste **todo o conteúdo desta pasta** (o `index.html`, a pasta `vendor` e os demais arquivos) e clique em **Commit changes**.

## 2. Ligar o GitHub Pages
1. No repositório: **Settings → Pages**.
2. Em **Build and deployment**, Source: **Deploy from a branch**. Branch: **main**, pasta **/ (root)**. Clique em **Save**.
3. Em 1–2 minutos o site fica em `https://SEU-USUARIO.github.io/digitaliza/`.

## 3. Colocar o seu domínio
Faça nesta ordem (primeiro no GitHub, depois no DNS):

1. Ainda em **Settings → Pages**, em **Custom domain**, digite o seu domínio (ex.: `seudominio.com.br`) e clique em **Save**.
2. No **Registro.br**, abra o domínio, vá em **DNS → Editar zona** (usando os servidores DNS do próprio Registro.br) e crie:

| Tipo  | Nome            | Dados                     |
|-------|-----------------|---------------------------|
| A     | (em branco / @) | 185.199.108.153           |
| A     | (em branco / @) | 185.199.109.153           |
| A     | (em branco / @) | 185.199.110.153           |
| A     | (em branco / @) | 185.199.111.153           |
| CNAME | www             | SEU-USUARIO.github.io     |

3. Espere o DNS propagar (de minutos a algumas horas). Quando o GitHub mostrar que o domínio está ok, marque **Enforce HTTPS**.

## 4. Atualizar o site depois
Suba os arquivos novos no repositório (mesmo jeito do passo 1). Se mudar arquivos, abra o `sw.js` e troque `digitaliza-v1` por `digitaliza-v2` (e assim por diante), para os celulares baixarem a versão nova.

## Arquivos
- `index.html` — o aplicativo
- `vendor/` — detecção de bordas com IA (scanic, licença MIT — veja `vendor/LICENSE-scanic.txt`)
- `manifest.webmanifest`, ícones — permitem "instalar" o site na tela inicial do celular
- `sw.js` — guarda o site no aparelho para abrir rápido e funcionar sem internet
