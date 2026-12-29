---
title: "Uma CDS View raiz para RAP, linha por linha"
date: 2026-12-04
description: "O que cada linha de uma root view entity de pedidos de venda faz, e por que ela é o primeiro passo de um business object em RAP."
tags: ["sap", "abap", "cds", "rap"]
translationKey: "cds-root-view"
featured: true
split: true
---

No RAP (ABAP RESTful Application Programming Model), todo business object começa por uma CDS view entity. Ela define os dados do objeto, as chaves e como os nós se relacionam. O comportamento (criar, alterar, apagar, validar) vem depois, na behavior definition, mas sempre em cima dessa view.

O exemplo é uma view de pedidos de venda:

```cds
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Pedidos de venda'
define root view entity ZR_SalesOrder
  as select from zsales_order
  composition [0..*] of ZR_SalesOrderItem as _Item
{
  key order_uuid   as OrderUUID,
      order_id     as OrderID,
      customer     as Customer,
      @Semantics.amount.currencyCode: 'Currency'
      gross_amount as GrossAmount,
      currency     as Currency,
      _Item
}
```

## As anotações do cabeçalho {data-lines="1-2"}

`@AccessControl.authorizationCheck: #CHECK` diz que a view deve ter um controle de acesso em DCL (um `define role`). Quando o papel existe, as leituras pela view passam pelas condições dele. Quando não existe, o editor avisa na verificação de sintaxe. É o valor que faz sentido para dados de negócio: o aviso lembra que falta definir quem pode ver o quê.

`@EndUserText.label` é o rótulo da view, que aparece nas ferramentas e pode ser traduzido.

## A definição {data-lines="3-4"}

`define root view entity` junta duas ideias:

- **view entity** é a sintaxe atual de CDS. Diferente da antiga `define view`, ela não gera uma view SQL no dicionário e não precisa da anotação `@AbapCatalog.sqlViewName`.
- **root** marca esta view como o nó raiz do business object. Num objeto em RAP existe exatamente uma raiz, e os outros nós ficam pendurados nela.

`as select from zsales_order` aponta a fonte dos dados, aqui a tabela que guarda os pedidos.

## A composição {data-lines="5"}

`composition [0..*] of ZR_SalesOrderItem as _Item` declara que um pedido tem de zero a muitos itens e que os itens fazem parte dele. Composição é mais forte que uma associação comum: o item não existe sem o pedido, é apagado junto com ele e é bloqueado quando o pedido é bloqueado.

Do outro lado, a view dos itens precisa declarar o caminho de volta, com `association to parent ZR_SalesOrder as _Order`.

## Os campos {data-lines="6-14"}

`key order_uuid as OrderUUID` usa uma UUID como chave. É o padrão mais simples em RAP gerenciado, porque o framework consegue gerar a chave sozinho na criação.

Os aliases em CamelCase (`OrderID`, `Customer`) são os nomes que o resto do modelo vai enxergar: a behavior definition, as projeções e o serviço OData.

`@Semantics.amount.currencyCode: 'Currency'` liga o valor ao campo de moeda. Sem essa referência, o sistema não sabe quantas casas decimais o valor tem, e em view entities um campo de valor do tipo CURR exige essa ligação.

Por fim, `_Item` publica a composição na lista de campos. Sem isso, quem consome a view, incluindo a behavior definition, não consegue navegar do pedido para os itens.

## O que vem depois {data-lines="0"}

Com a view raiz e a dos itens prontas, o próximo passo é a behavior definition, que diz quais operações o objeto aceita, e depois a projeção e o serviço que expõem tudo isso por OData. Fica para os próximos posts.
