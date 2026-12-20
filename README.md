# Catálogo de Produtos

Projeto de estudo em React + TypeScript: um catálogo de produtos com navegação entre páginas, filtro por categoria, busca por nome e favoritos salvos no navegador.

> Este é um projeto de aprendizado, feito para praticar React Router, hooks e componentes reutilizáveis. Os produtos são dados fictícios definidos no próprio código — não há backend nem API.

## Funcionalidades

- **Layout compartilhado** com Header e Footer em todas as páginas
- **Lista de produtos** com links para a página de cada produto
- **Filtro por categoria** usando search params na URL (`/products?category=tvs`)
- **Busca por nome** em tempo real, combinada com o filtro de categoria
- **Foco automático** no campo de busca ao abrir a página e ao trocar de categoria
- **Página de detalhes** de cada produto, com tratamento para produto não encontrado
- **Favoritar produtos**, com a lista de favoritos persistida no `localStorage`
- **Botão Voltar** que retorna para a página anterior mantendo o filtro aplicado
- **Página 404** para rotas inexistentes

## Tecnologias

- React
- TypeScript
- React Router
- CSS Modules
- Vite

## O que eu aprendi neste projeto

- Rotas com React Router: layout com `<Outlet />`, rotas dinâmicas (`/products/:id`), `useParams`, `useSearchParams` e `useNavigate`
- A diferença entre `useParams` (valor no caminho da URL) e `useSearchParams` (valor depois do `?`)
- Componentes reutilizáveis tipados (`Button` e `Input`) recebendo props com `{...rest}`
- Input controlado: o texto da busca mora no estado, e o mesmo `onChange` que mostra o que foi digitado alimenta o filtro
- Combinar filtros em sequência: primeiro a categoria, depois a busca sobre o resultado
- Persistir estado no `localStorage` com `JSON.stringify`/`JSON.parse` e inicialização preguiçosa do `useState`
- `useRef` para acessar o elemento do input e focar nele com `useEffect`
- Como seletores de tag vazam no CSS Modules e por que ancorar os estilos em classes

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereço que o Vite mostrar no terminal (geralmente `http://localhost:5173`).

## Estrutura

```
src/
  Components/   Button e Input reutilizáveis
  Layout/       Header, Footer e <Outlet />
  Pages/        Home, Products, ProductDetails e NotFound
  Routes/       definição das rotas
  data/         lista de produtos (dados fictícios)
```
