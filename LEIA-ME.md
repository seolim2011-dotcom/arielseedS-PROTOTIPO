# Ari-el Seeds: proposta de redesign

Esta é uma versão estática do site arielseeds.com (o original é feito em WordPress + Elementor + WooCommerce), com o checklist de ajustes já aplicado.

> **Protótipo não oficial.** Esta é uma proposta de redesign e não é o site oficial da Ari-el Seeds.
> A marca, as fotos e os textos dos produtos pertencem à Ari-el Seeds. O site oficial é arielseeds.com.

## Onde editar cada coisa

| Quero mudar…                                   | Arquivo |
|------------------------------------------------|---------|
| Produtos: nome, foto, características, tabela, tolerâncias | `dados/produtos.js` → `PRODUTOS` |
| Culturas e menu "Produtos" (`en` = nome em inglês) | `dados/produtos.js` → `CATEGORIAS` |
| Equipe da página Contato                       | `dados/contatos.js` |
| Depoimentos e resultados de campo (Home)       | `dados/depoimentos.js` |
| WhatsApp de orçamento, Google Analytics, CNPJ, RENASEM, endereço, destaques | `assets/js/site.js` → `SITE` |
| Slogan, botões e todos os textos (PT e EN)     | `assets/js/site.js` → `T.pt` / `T.en` |
| Cores, fontes e espaçamentos                   | `assets/css/style.css` (variáveis no topo) |
| Páginas Sobre e Política de privacidade        | `sobre.html`, `privacidade.html` |

## Pendências: informação que só a empresa tem

Esses trechos aparecem no site marcados como **"a preencher"**:

- Razão social, CNPJ, RENASEM e endereço (rodapé e Política de privacidade).
- Texto da página Sobre: história, origem do material genético, testes de qualidade.
- Política de privacidade: precisa passar pelo jurídico e ter o e-mail do encarregado (DPO).
- WhatsApp geral de orçamento. Enquanto estiver vazio, o botão "Pedir orçamento" leva à página Contato e já deixa a mensagem pronta para o consultor escolhido.
- ID do Google Analytics. O site original não mede audiência: o plugin MonsterInsights está instalado, mas nunca foi configurado.
- Depoimentos e resultados de campo reais. A seção só aparece quando houver algum.
- A foto original do banner, sem texto. Hoje o banner usa um recorte da imagem do celular.
- Um logotipo simplificado feito por um designer. O do celular (`assets/img/logo-texto.svg`) é provisório e tem só o nome.
- Validação do slogan proposto.

## Como visualizar

Abra `index.html` no navegador, ou rode um servidor local:

```
python -m http.server 8765
```
