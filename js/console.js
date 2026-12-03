
/*
 * FOXPHANTOM203 — CONSOLE GREETING
 * Portfolio Easter Egg
 */

console.clear();

const fox = `
███████╗ ██████╗ ██╗  ██╗
██╔════╝██╔═══██╗╚██╗██╔╝
█████╗  ██║   ██║ ╚███╔╝
██╔══╝  ██║   ██║ ██╔██╗
██║     ╚██████╔╝██╔╝ ██╗
╚═╝      ╚═════╝ ╚═╝  ╚═╝
`;

console.log(
  "%c HELLO WORLD! ",
  "color: #ff8c00; background: #171717; font-size: 32px; font-weight: bold; padding: 15px; border: 3px solid #ff8c00;"
);

console.log(
  "%cWelcome to FoxPhantom203's Portfolio.",
  "color: #ff9d00; font-size: 18px; font-weight: bold;"
);

console.log(
  "%c" + fox,
  "color: #ff8c00; font-size: 12px; font-weight: bold;"
);

console.log(
  "%cA little fox left something here...",
  "color: #888; font-size: 14px; font-style: italic;"
);

// Nyan Cat Easter Egg
console.log(
  "%cNyan Cat 🌈🐱",
  "color: #ff69b4; font-size: 24px; font-weight: bold;"
);

console.log(
  "%c🚀 Nyan Nyan Nyan! 🌈",
  "background: linear-gradient(90deg, #ff0000, #ff9900, #ffff00, #00ff00, #0099ff, #9900ff); color: white; font-size: 18px; padding: 10px;"
);

console.log(
  "%cThanks for exploring. Stay curious!",
  "color: #00ccff; font-size: 14px; font-weight: bold;"
);

console.log("%c— FoxPhantom203", "color: #ff8c00; font-size: 16px;");
