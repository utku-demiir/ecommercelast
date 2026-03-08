import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products', () => {
  const products = ref([
    {
      id: 1,
      name: 'Graphic Designer',
      price: 12999,
      image: '../src/images/image-1.png',
      description: 'Yüksek performanslı laptop, iş ve oyun için ideal.',
      category: 'Elektronik',
      stock: 15
    },
    {
      id: 2,
      name: 'Akıllı Telefon',
      price: 8999,
      image: 'https://via.placeholder.com/400x300?text=Telefon',
      description: 'Son teknoloji akıllı telefon, 128GB hafıza.',
      category: 'Elektronik',
      stock: 25
    },
    {
      id: 3,
      name: 'Kulaklık',
      price: 599,
      image: 'https://via.placeholder.com/400x300?text=Kulaklık',
      description: 'Kablosuz Bluetooth kulaklık, 30 saat pil ömrü.',
      category: 'Elektronik',
      stock: 50
    },
    {
      id: 4,
      name: 'Tablet',
      price: 5499,
      image: 'https://via.placeholder.com/400x300?text=Tablet',
      description: '10 inç ekranlı tablet, çok amaçlı kullanım.',
      category: 'Elektronik',
      stock: 20
    },
    {
      id: 5,
      name: 'Saat',
      price: 1299,
      image: 'https://via.placeholder.com/400x300?text=Saat',
      description: 'Akıllı saat, sağlık takibi ve bildirimler.',
      category: 'Aksesuar',
      stock: 30
    },
    {
      id: 6,
      name: 'Kamera',
      price: 15999,
      image: 'https://via.placeholder.com/400x300?text=Kamera',
      description: 'Profesyonel DSLR kamera, 4K video kayıt.',
      category: 'Elektronik',
      stock: 10
    }
  ])

  const getProductById = (id) => {
    return products.value.find(product => product.id === parseInt(id))
  }

  return {
    products,
    getProductById
  }
})
