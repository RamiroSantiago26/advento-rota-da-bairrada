# Bolachas do advento · Rota da Bairrada

Calendário do advento da Rota da Bairrada: uma bolacha por dia, de 1 a 25 de dezembro.

- `index.html`: página completa, com o topo de farinha e a grelha de bolachas.
- `embed.html`: só as bolachas, sem o topo. É para colocar num iframe no site.
- `dados.js`: **os conteúdos dos 25 dias**. É o único ficheiro que precisa de ser editado no dia a dia.
- `photos/`: fotografias dos dias.
- `img/`: bolachas, logótipo.
- `CNAME`: o subdomínio `advento.rotadabairrada.pt`.

## Editar o conteúdo de um dia
1. Abre `dados.js` no GitHub e clica no lápis (Edit).
2. Altera o texto entre aspas simples. Se o texto tiver uma aspa simples, escreve `\'`.
3. Clica em **Commit changes**. O site atualiza-se ao fim de cerca de 1 minuto.

## Juntar uma fotografia
1. Abre a pasta `photos/` e escolhe Add file › Upload files. Usa um JPG de cerca de 1200 px de largura.
2. Em `dados.js`, escreve o nome do ficheiro no campo `foto` desse dia, por exemplo `foto: 'bucaco.jpg'`.

Sem fotografia, a janela mostra a bolacha do dia sobre o fundo.

## Pré-visualizar dias futuros
As bolachas só abrem no dia certo (hora de Lisboa). Para rever o conteúdo antes, acrescenta `?pre=` ao endereço:
`https://advento.rotadabairrada.pt/?pre=25` abre todas as bolachas, só no teu browser.

## Publicar (GitHub Pages)
1. Em Settings › Pages, escolhe Source: **Deploy from a branch**, depois `main` e `/ (root)`, e clica em Save.
2. Em Custom domain, escreve `advento.rotadabairrada.pt`. O ficheiro `CNAME` já está criado.
3. No DNS do domínio `rotadabairrada.pt`, cria um registo **CNAME**: `advento` → `ramirosantiago26.github.io`
4. Quando o DNS estiver ativo, marca **Enforce HTTPS**.

## Mostrar no site (OneOffice, bloco iframe)
```html
<iframe src="https://advento.rotadabairrada.pt/embed.html" title="Bolachas do advento" style="width:100%;height:1000px;border:0" loading="lazy"></iframe>
```

## Fonte Sentinel
A página pede a fonte `Sentinel` em primeiro lugar e usa a Fraunces quando não a encontra. Para a ativar:
1. Põe os ficheiros licenciados numa pasta `fonts/`, por exemplo `Sentinel-Bold.woff2` e `Sentinel-Book.woff2`.
2. Acrescenta ao `<style>` das duas páginas:

```css
@font-face{font-family:Sentinel;font-weight:700;src:url(fonts/Sentinel-Bold.woff2) format('woff2')}
@font-face{font-family:Sentinel;font-weight:500;src:url(fonts/Sentinel-Book.woff2) format('woff2')}
```
Confirmem que a licença da Hoefler&Co cobre o domínio `advento.rotadabairrada.pt`.
