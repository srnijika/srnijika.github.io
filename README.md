# Portfólio

Portfólio pessoal estático feito com **HTML, CSS e JavaScript puro**, pronto para hospedar no **GitHub Pages**.

## Personalizar

Todos os textos, projetos, habilidades, experiências e links ficam em [`js/data.js`](js/data.js). Edite esse arquivo com seus dados e atualize o `<title>` / meta description se desejar (o script já sincroniza os metadados automaticamente a partir do `data.js`).

Para trocar a foto de perfil, substitua [`assets/foto.jpg`](assets/foto.jpg) (ela também é usada como favicon). O ícone alternativo em [`assets/favicon.svg`](assets/favicon.svg) pode ser removido se não for usado.

## Visualizar localmente

Basta abrir `index.html` no navegador, ou servir a pasta:

```bash
python -m http.server 8000
# acesse http://localhost:8000
```

## Publicar no GitHub Pages

1. Crie um repositório no GitHub chamado `SEU-USUARIO.github.io` (para a URL `https://SEU-USUARIO.github.io`) ou qualquer outro nome (a URL será `https://SEU-USUARIO.github.io/nome-do-repo`).
2. Inicialize e envie o projeto:

```bash
git init
git add .
git commit -m "Initial commit: portfólio"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-USUARIO.github.io.git
git push -u origin main
```

3. No repositório, acesse **Settings → Pages → Build and deployment** e selecione **Deploy from a branch → main / (root)**.
4. Aguarde alguns minutos e acesse a URL do GitHub Pages.

O arquivo `.nojekyll` já está incluído para garantir que arquivos iniciados por `_` não sejam ignorados.

## Recursos

- Layout responsivo (mobile, tablet e desktop)
- Tema claro/escuro com persistência e respeito à preferência do sistema
- Filtro de projetos por categoria
- Acessibilidade: navegação por teclado, `skip-link`, `aria-*`, contraste e `prefers-reduced-motion`
- Sem dependências ou etapa de build
