import api from './axios'


export function getAddresses() {
  return api.get('/user/address').then((res) => res.data)
}


export function addAddress(payload) {
  return api.post('/user/address', {
    title: payload.title,
    name: payload.name,
    surname: payload.surname,
    phone: payload.phone,
    city: payload.city,
    district: payload.district,
    neighborhood: payload.neighborhood
  }).then((res) => res.data)
}


export function updateAddress(payload) {
  return api.put('/user/address', {
    id: payload.id,
    title: payload.title,
    name: payload.name,
    surname: payload.surname,
    phone: payload.phone,
    city: payload.city,
    district: payload.district,
    neighborhood: payload.neighborhood
  }).then((res) => res.data)
}


export function deleteAddress(addressId) {
  return api.delete(`/user/address/${addressId}`).then((res) => res.data)
}


export function getCards() {
  return api.get('/user/card').then((res) => res.data)
}


export function addCard(payload) {
  return api.post('/user/card', {
    card_no: payload.card_no,
    expire_month: Number(payload.expire_month),
    expire_year: Number(payload.expire_year),
    name_on_card: payload.name_on_card
  }).then((res) => res.data)
}


export function updateCard(payload) {
  return api.put('/user/card', {
    id: String(payload.id),
    card_no: payload.card_no,
    expire_month: Number(payload.expire_month),
    expire_year: Number(payload.expire_year),
    name_on_card: payload.name_on_card
  }).then((res) => res.data)
}


export function deleteCard(cardId) {
  return api.delete(`/user/card/${cardId}`).then((res) => res.data)
}


export function createOrder(payload) {
  return api.post('/order', payload).then((res) => res.data)
}


export function getOrders() {
  return api.get('/order').then((res) => res.data)
}
