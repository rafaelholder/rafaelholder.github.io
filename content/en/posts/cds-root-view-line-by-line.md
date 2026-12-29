---
title: "A root CDS view for RAP, line by line"
date: 2026-12-04
description: "What each line of a sales order root view entity does, and why it is the first step of a RAP business object."
tags: ["sap", "abap", "cds", "rap"]
translationKey: "cds-root-view"
featured: true
split: true
---

In RAP (ABAP RESTful Application Programming Model), every business object starts with a CDS view entity. It defines the object's data, its keys and how its nodes relate to each other. Behavior (create, update, delete, validate) comes later, in the behavior definition, but always on top of this view.

The example is a sales order view:

```cds
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Sales orders'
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

## The header annotations {data-lines="1-2"}

`@AccessControl.authorizationCheck: #CHECK` says the view should have a DCL access control (a `define role`). When the role exists, reads through the view go through its conditions. When it does not, the editor warns you in the syntax check. It is the sensible value for business data: the warning reminds you that nobody has defined who can see what yet.

`@EndUserText.label` is the view's label, shown in the tools and translatable.

## The definition {data-lines="3-4"}

`define root view entity` combines two ideas:

- **view entity** is the current CDS syntax. Unlike the old `define view`, it does not generate an SQL view in the dictionary and does not need the `@AbapCatalog.sqlViewName` annotation.
- **root** marks this view as the root node of the business object. A RAP object has exactly one root, and the other nodes hang from it.

`as select from zsales_order` points to the data source, here the table that stores the orders.

## The composition {data-lines="5"}

`composition [0..*] of ZR_SalesOrderItem as _Item` declares that an order has zero to many items and that the items are part of it. A composition is stronger than a plain association: an item does not exist without its order, it is deleted along with it, and it is locked when the order is locked.

On the other side, the item view has to declare the way back, with `association to parent ZR_SalesOrder as _Order`.

## The fields {data-lines="6-14"}

`key order_uuid as OrderUUID` uses a UUID as the key. It is the simplest pattern in managed RAP, because the framework can generate the key by itself on create.

The CamelCase aliases (`OrderID`, `Customer`) are the names the rest of the model will see: the behavior definition, the projections and the OData service.

`@Semantics.amount.currencyCode: 'Currency'` ties the amount to the currency field. Without that reference the system does not know how many decimal places the amount has, and in view entities an amount field of type CURR requires it.

Finally, `_Item` exposes the composition in the field list. Without it, consumers of the view, including the behavior definition, cannot navigate from the order to its items.

## What comes next {data-lines="0"}

With the root view and the item view in place, the next step is the behavior definition, which states the operations the object accepts, followed by the projection and the service that expose it all over OData. That is for the next posts.
