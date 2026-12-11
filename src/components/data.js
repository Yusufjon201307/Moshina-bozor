import car1 from '../img/car1.jpg'
import car2 from '../img/car2.jpg'
import car3 from '../img/car3.jpg'

export const statsData = [
  { id: 1, label: "Modellar", value: "5" },
  { id: 2, label: "Markalar", value: "28" },
  { id: 3, label: "Mashinalar", value: "36" },
  { id: 4, label: "Foydalanuvchilar", value: "56,200" }
]

export const brandsData = [
  { id: 1, name: "Chevrolet", count: 3 },
  { id: 2, name: "Kia", count: 2 },
  { id: 3, name: "Mercedes", count: 2 },
  { id: 4, name: "Toyota", count: 2 },
  { id: 5, name: "Audi", count: 1 }
]

export const cars = [
  {
    id: 1,
    brand: "Chevrolet",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
    badge: "Top",
    year: "2023",
    title: "Chevrolet Onix",
    mileage: "10000",
    color: "qora",
    region: "Buxoro",
    price: "180 000 000",
    desc: "Chevrolet Onix, holati ideal, yurgani halol, salon toza."
  },
  {
    id: 2,
    brand: "Chevrolet",
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800",
    badge: "Top",
    year: "2023",
    title: "Chevrolet Tracker-2",
    mileage: "8300",
    color: "qora",
    region: "Samarqand",
    price: "230 000 000",
    desc: "Chevrolet Tracker-2 Premier, panorama lyuk, full pozitsiya."
  },
  {
    id: 3,
    brand: "Chevrolet",
    img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800",
    badge: "Top",
    year: "2023",
    title: "Chevrolet Monza",
    mileage: "0",
    color: "qora",
    region: "Buxoro",
    price: "189 000 000",
    desc: "Yangi Chevrolet Monza, probegi 0 km, hujjatlari tayyor."
  },
  {
    id: 4,
    brand: "Kia",
    img: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800",
    badge: "Top",
    year: "2023",
    title: "Kia Sportage",
    mileage: "89000",
    color: "oq",
    region: "Andijon",
    price: "489 000 000",
    desc: "Kia Sportage, keng salon, qulay yurish va ishonchli dvigatel."
  },
  {
    id: 5,
    brand: "Kia",
    img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800",
    badge: "Top",
    year: "2024",
    title: "Kia K5",
    mileage: "12000",
    color: "kulrang",
    region: "Toshkent",
    price: "410 000 000",
    desc: "Kia K5 GT-Line, kraskasi toza, barcha qulayliklar mavjud."
  },
  {
    id: 6,
    brand: "Mercedes",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
    badge: "Top",
    year: "2023",
    title: "Mercedes AMG",
    mileage: "29000",
    color: "qora",
    region: "Buxoro",
    price: "799 000 000",
    desc: "Mercedes AMG, sportiv ko'rinish va yuqori quvvat."
  },
  {
    id: 7,
    brand: "Mercedes",
    img: car1,
    badge: "Top",
    year: "2022",
    title: "Mercedes E-Class",
    mileage: "41000",
    color: "qora",
    region: "Toshkent",
    price: "690 000 000",
    desc: "Mercedes E-Class, biznes klass, ideal holatda."
  },
  {
    id: 8,
    brand: "Toyota",
    img: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800",
    badge: "Top",
    year: "2023",
    title: "Toyota Crown",
    mileage: "0",
    color: "Qizil (black-line)",
    region: "Andijon",
    price: "789 000 000",
    desc: "Yangi Toyota Crown, gibrid dvigatel, yuqori qulaylik."
  },
  {
    id: 9,
    brand: "Toyota",
    img: car2,
    badge: "Top",
    year: "2023",
    title: "Toyota Camry",
    mileage: "15000",
    color: "oq",
    region: "Samarqand",
    price: "465 000 000",
    desc: "Toyota Camry 3.5, kraskasi toza, salon charmli."
  },
  {
    id: 10,
    brand: "Audi",
    img: car3,
    badge: "Top",
    year: "2023",
    title: "Audi A6 Quattro",
    mileage: "19000",
    color: "qora",
    region: "Toshkent",
    price: "640 000 000",
    desc: "Audi A6 Quattro, to'liq uzatma, yumshoq va tezkor."
  }
]

export const bestOfferCar = {
  id: 6,
  img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
  title: "Mercedes Maybach",
  mileage: "79 000",
  color: "qora",
  region: "Andijon",
  price: "2 499 000 000"
}

export const reviewsData = [
  { id: 1, author: "Inomjon", carName: "Chevrolet Malibu", rating: 5, text: "Mashina puliga arzimaydi", likes: 2 },
  { id: 2, author: "Azizbek", carName: "Chevrolet Malibu", rating: 5, text: "Yomon emas, tavsiya qilaman", likes: 1 },
  { id: 3, author: "Ilhomjon", carName: "Chevrolet Matiz", rating: 5, text: "Haqiqiy pul topar, kamxarj moshina", likes: 0 },
  { id: 4, author: "Islombek", carName: "Toyota Crown", rating: 5, text: "Puliga arziydi, tavsiya qilaman", likes: 5 },
  { id: 5, author: "Bobur", carName: "Chevrolet Malibu", rating: 5, text: "Moshina olganimga 2oy boldi, juda yaxshi", likes: 4 },
  { id: 6, author: "Inomjon", carName: "Chevrolet Damas", rating: 5, text: "Pul topmoqchi bosez Damas oling", likes: 2 }
]

export const latestNews = [
  {
    id: 1,
    img: car1,
    title: "2023 yilda eng ko'p avtomobilni qaysi davlat eksport qilgani ma'lu...",
    date: "09-01-2024"
  },
  {
    id: 2,
    img: car2,
    title: "Sony o'zining ilk elektromobilini namoyish etdi",
    date: "07-01-2024"
  },
  {
    id: 3,
    img: car3,
    title: "Roewe DSX DMH taqdim etildi",
    date: "07-01-2024"
  }
]

export const news = latestNews