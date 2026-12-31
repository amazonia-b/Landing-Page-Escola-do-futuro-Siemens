export const BIO_STEPS = [
  { n: "01", title: "Resíduos", color: "#a6ee5c", text: "Arraste (ou toque) um resíduo até o funil. Ele entra com a mesma quantidade de água." },
  { n: "02", title: "Biodigestão", color: "#ff7a1a", text: "Microrganismos transformam a matéria orgânica em um ambiente sem oxigênio." },
  { n: "03", title: "Biogás", color: "#ffc21f", text: "O biogás se acumula na parte de cima e pode ser usado no preparo de alimentos." },
  { n: "04", title: "Biofertilizante", color: "#6fd672", text: "O líquido que sai pode ser aproveitado no cultivo de plantas, conforme orientação técnica." },
];

export const BIO_FOODS = [
  { id: "banana", icon: "🍌", label: "Casca de banana", ok: true, why: "Restos de frutas são ótimo alimento para os microrganismos." },
  { id: "tomate", icon: "🍅", label: "Tomate", ok: true, why: "Sobras de verduras e legumes se decompõem bem." },
  { id: "alface", icon: "🥬", label: "Folhas", ok: true, why: "Folhas de hortaliças da cozinha podem entrar." },
  { id: "arroz", icon: "🍚", label: "Sobra de comida", ok: true, why: "Restos de refeição viram energia em vez de lixo." },
  { id: "ovo", icon: "🥚", label: "Casca de ovo", ok: true, why: "Pode entrar junto com os outros restos de alimento." },
  { id: "plastico", icon: "🥤", label: "Copo plástico", ok: false, why: "Plástico não é digerido pelos microrganismos. Vai para a reciclagem." },
  { id: "lata", icon: "🥫", label: "Lata", ok: false, why: "Metal não se decompõe e pode danificar o sistema." },
  { id: "sabao", icon: "🧼", label: "Sabão e químicos", ok: false, why: "Produtos de limpeza podem matar os microrganismos." },
  { id: "citrico", icon: "🍊", label: "Muita casca cítrica", ok: false, why: "Em grande quantidade, o óleo da casca atrapalha a digestão." },
] as const;

export const BIO_PHASES = [
  { name: "Hidrólise", from: "Carboidratos, proteínas e gorduras", to: "açúcares, aminoácidos e ácidos graxos", text: "As moléculas grandes são quebradas em pedaços menores.", color: "#ffc21f" },
  { name: "Acidogênese", from: "Açúcares, aminoácidos e ácidos graxos", to: "ácidos orgânicos, H₂ e CO₂", text: "Bactérias fermentam esses pedaços e produzem ácidos.", color: "#ff7a1a" },
  { name: "Acetogênese", from: "Ácidos orgânicos", to: "acetato, H₂ e CO₂", text: "Os ácidos viram o alimento das produtoras de metano.", color: "#ff5d8f" },
  { name: "Metanogênese", from: "Acetato, H₂ e CO₂", to: "metano (CH₄) e CO₂ = biogás", text: "Arqueias, que só vivem sem oxigênio, produzem o metano.", color: "#39b0ff" },
];

