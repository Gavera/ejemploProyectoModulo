import { createRouter, createWebHistory } from 'vue-router'
import ListadoProducto from '../Views/ListadoProducto.vue'
import DetalleProducto from '../Views/DetalleProducto.vue'
import TestCicloVida from '../Views/TestCicloVida.vue'

const productos = [
  {
    nombre: "SMART TV LG OLED 4K UHD 65” OLED65C5PSA",
    marca: "LG",
    precioNormal: 1000,
    precioOferta: 800,
    porcentajeDescuento: 20,
    sku: "1234567890",
    descripcion: "La mejor TV del mercado, con la mejor imagen y el mejor sonido.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#000000",
    stock: 10,
  },
  {
    nombre: "SMART TV Samsung QLED 55'' QN55Q60AA",
    marca: "Samsung",
    precioNormal: 950,
    precioOferta: 760,
    porcentajeDescuento: 20,
    sku: "1234567891",
    descripcion: "Imagen en calidad QLED 4K con colores vivos y sonido adaptativo.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#1a1a1a",
    stock: 7,
  },
  {
    nombre: "SMART TV Sony Bravia XR 55'' XR55X90K",
    marca: "Sony",
    precioNormal: 1200,
    precioOferta: 950,
    porcentajeDescuento: 21,
    sku: "1234567892",
    descripcion: "Tecnología Cognitive Processor XR para una experiencia de visualización avanzada.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#222244",
    stock: 5,
  },
  {
    nombre: "SMART TV Philips 4K Ambilight 70'' 70PUS7906/12",
    marca: "Philips",
    precioNormal: 1350,
    precioOferta: 1100,
    porcentajeDescuento: 19,
    sku: "1234567893",
    descripcion: "Ambilight de tres lados para una experiencia envolvente.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#585858",
    stock: 6,
  },
  {
    nombre: "SMART TV Hisense 50'' UHD 50A6H",
    marca: "Hisense",
    precioNormal: 700,
    precioOferta: 560,
    porcentajeDescuento: 20,
    sku: "1234567894",
    descripcion: "Disfruta de colores intensos y conectividad completa.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#383838",
    stock: 9,
  },
  {
    nombre: "SMART TV LG NanoCell 65'' 65NANO80SPA",
    marca: "LG",
    precioNormal: 1100,
    precioOferta: 880,
    porcentajeDescuento: 20,
    sku: "1234567895",
    descripcion: "Tecnología NanoCell para una imagen pura y clara.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#2d3436",
    stock: 8,
  },
  {
    nombre: "SMART TV TCL 50” 4K UHD 50C725",
    marca: "TCL",
    precioNormal: 800,
    precioOferta: 640,
    porcentajeDescuento: 20,
    sku: "1234567896",
    descripcion: "Panel QLED con Dolby Vision y Android TV.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#454545",
    stock: 12,
  },
  {
    nombre: "SMART TV Samsung The Frame 43'' QLED 4K",
    marca: "Samsung",
    precioNormal: 1400,
    precioOferta: 1200,
    porcentajeDescuento: 14,
    sku: "1234567897",
    descripcion: "Diseñado para parecer un cuadro, la TV que se integra a tu ambiente.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#e5e3dc",
    stock: 4,
  },
  {
    nombre: "SMART TV LG UHD AI ThinQ 55'' 55UQ80006LB",
    marca: "LG",
    precioNormal: 900,
    precioOferta: 700,
    porcentajeDescuento: 22,
    sku: "1234567898",
    descripcion: "Con inteligencia artificial ThinQ y procesador avanzado.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#323232",
    stock: 13,
  },
  {
    nombre: "SMART TV Sony Bravia 4K 75'' XR-75X90J",
    marca: "Sony",
    precioNormal: 2200,
    precioOferta: 1800,
    porcentajeDescuento: 18,
    sku: "1234567899",
    descripcion: "Bravia XR para colores naturales en una pantalla gigante.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#202020",
    stock: 3,
  },
  {
    nombre: "SMART TV Panasonic 4K 58'' TX-58JX700E",
    marca: "Panasonic",
    precioNormal: 950,
    precioOferta: 760,
    porcentajeDescuento: 20,
    sku: "1234567900",
    descripcion: "Calidad de imagen increíble y sistema operativo Android TV.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#55585e",
    stock: 7,
  },
  {
    nombre: "SMART TV LG OLED evo 55'' OLED55C26LD",
    marca: "LG",
    precioNormal: 1800,
    precioOferta: 1650,
    porcentajeDescuento: 8,
    sku: "1234567901",
    descripcion: "Panel OLED evo con procesador α9 Gen5 AI.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#090b0b",
    stock: 10,
  },
  {
    nombre: "SMART TV Samsung Crystal UHD 65'' CU8000",
    marca: "Samsung",
    precioNormal: 850,
    precioOferta: 690,
    porcentajeDescuento: 19,
    sku: "1234567902",
    descripcion: "Crystal Processor 4K para todo tipo de contenido.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#3b3b3b",
    stock: 9,
  },
  {
    nombre: "SMART TV Philips OLED 4K UHD 48'' 48OLED806/12",
    marca: "Philips",
    precioNormal: 1600,
    precioOferta: 1450,
    porcentajeDescuento: 9,
    sku: "1234567903",
    descripcion: "OLED Ambilight para una experiencia de cine en casa.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#0d151e",
    stock: 6,
  },
  {
    nombre: "SMART TV TCL 65” QLED 4K 65C825",
    marca: "TCL",
    precioNormal: 1200,
    precioOferta: 950,
    porcentajeDescuento: 21,
    sku: "1234567904",
    descripcion: "QLED con Mini-LED para un contraste superior.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#323c39",
    stock: 11,
  },
  {
    nombre: "SMART TV Sony Bravia Full Array 65'' XR-65X95J",
    marca: "Sony",
    precioNormal: 2100,
    precioOferta: 1800,
    porcentajeDescuento: 14,
    sku: "1234567905",
    descripcion: "Full Array LED para negros puros y contraste real.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#2c2f33",
    stock: 2,
  },
  {
    nombre: "SMART TV Hisense 43'' UHD 43A6BG",
    marca: "Hisense",
    precioNormal: 585,
    precioOferta: 470,
    porcentajeDescuento: 20,
    sku: "1234567906",
    descripcion: "Perfecto para habitaciones o ambientes secundarios.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#25282b",
    stock: 15,
  },
  {
    nombre: "SMART TV Panasonic OLED 55'' TX-55HZ1000E",
    marca: "Panasonic",
    precioNormal: 1700,
    precioOferta: 1490,
    porcentajeDescuento: 12,
    sku: "1234567907",
    descripcion: "Vibrante panel OLED con soporte para HDR10+ y Dolby Vision.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#1b1b1b",
    stock: 6,
  },
  {
    nombre: "SMART TV LG QNED MiniLED 75'' 75QNED916PA",
    marca: "LG",
    precioNormal: 2200,
    precioOferta: 2000,
    porcentajeDescuento: 9,
    sku: "1234567908",
    descripcion: "Lo último en tecnología de retroiluminación con MiniLED.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#212529",
    stock: 5,
  },
  {
    nombre: "SMART TV Samsung Neo QLED 55'' QN55QN90A",
    marca: "Samsung",
    precioNormal: 1850,
    precioOferta: 1650,
    porcentajeDescuento: 10,
    sku: "1234567909",
    descripcion: "Neo QLED lleva el 4K a un nuevo nivel.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#000",
    stock: 9,
  },
  {
    nombre: "SMART TV Philips 4K UHD 65'' 65PUS8506/12",
    marca: "Philips",
    precioNormal: 1050,
    precioOferta: 800,
    porcentajeDescuento: 24,
    sku: "1234567910",
    descripcion: "Dolby Vision y Atmos para cine en casa.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#515151",
    stock: 10,
  },
  {
    nombre: "SMART TV Hisense ULED 65'' U8GQ",
    marca: "Hisense",
    precioNormal: 1400,
    precioOferta: 1150,
    porcentajeDescuento: 18,
    sku: "1234567911",
    descripcion: "ULED y Quantum Dot para brillos punzantes y negros profundos.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#6a6a6a",
    stock: 7,
  },
  {
    nombre: "SMART TV TCL Android TV 43'' 43P618",
    marca: "TCL",
    precioNormal: 560,
    precioOferta: 420,
    porcentajeDescuento: 25,
    sku: "1234567912",
    descripcion: "Android TV integrado y diseño sin bordes.",
    imagenes: [
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741",
      "https://rimage.ripley.cl/home.ripley/Attachment/WOP/1/2000406824741/image1-2000406824741"
    ],
    color: "#393939",
    stock: 20,
  },

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path: '/',
    component: ListadoProducto,
    props: {
      productos
    }
  }, {
    path: '/producto/:sku',
    component: DetalleProducto,
    props: {
      productos
    }
  }],
})

export default router
