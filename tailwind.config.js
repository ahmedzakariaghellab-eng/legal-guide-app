const colors = ['red','blue','orange','teal','indigo','purple','rose','emerald','amber','slate','green','cyan','sky','fuchsia','lime','stone','neutral','yellow','pink','violet'];
module.exports = {
  content: ['./src/index.src.html'],
  // الألوان تأتي ديناميكياً من ملفات التحيين (update.json) فيجب تضمينها دائماً
  safelist: [{ pattern: new RegExp('^(bg|text|border)-(' + colors.join('|') + ')-(50|100|200|300|500|600|700|800|900)$') },
             { pattern: new RegExp('^text-(' + colors.join('|') + ')-900$') }],
  theme: { extend: {} }, plugins: []
};
