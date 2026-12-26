export const OWL_EXPLORATION_SCENES = [
  {
    id: "records-and-fields",
    thoughtText: "Mmm, veamos de qué modelo es este campo...",
    inspector: {
      header: "odoocito · Record & Field",
      lineOne: "<FormRenderer />",
      lineTwo: "└ <Field name=\"partner_id\" />",
      metaModel: "sale.order",
      metaExtra: "48 campos"
    },
    reactionText: "¡Wow! Ya sé todos sus registros y su origen."
  },
  {
    id: "inherited-views",
    thoughtText: "¿Qué vista heredada movió este botón aquí...?",
    inspector: {
      header: "odoocito · Views Tree",
      lineOne: "ir.ui.view · 24 herencias",
      lineTwo: "└ account_payment_ext.xml",
      metaModel: "account.payment",
      metaExtra: "prioridad 16"
    },
    reactionText: "¡Wow! Aquí está el XML exacto sin buscar."
  },
  {
    id: "owl-pos-component",
    thoughtText: "¿Qué componente JS renderiza esta pantalla...?",
    inspector: {
      header: "odoocito · OWL & PoS",
      lineOne: "<ProductScreen />",
      lineTwo: "└ <OrderWidget state=\"live\" />",
      metaModel: "pos.order",
      metaExtra: "12 props"
    },
    reactionText: "¡Wow! Puedo ver sus props y state en vivo."
  },
  {
    id: "orm-shell-query",
    thoughtText: "Probemos una consulta ORM rápida sin salir...",
    inspector: {
      header: "odoocito · Shell ORM",
      lineOne: "sale.order.search_read()",
      lineTwo: "└ [('state', '=', 'sale')]",
      metaModel: "sale.order",
      metaExtra: "200 OK · 14ms"
    },
    reactionText: "¡Wow! Resultado al instante en el navegador."
  }
];

export const CHAPTER_SCRIPTED_LINES = {
  chapterFiveText: "¡Es todo lo que vas a necesitar!",
  chapterSixText: "No digas que no te lo dije, ¡nos vemos!"
};
