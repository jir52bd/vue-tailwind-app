import { defineStore } from 'pinia'

export const useIdStore = defineStore('idStore', {
  state: () => ({
    user: {
      name: '',
      designation: '',
      phone: '',
      email: '',
      idNo: '',
      photo: '',
      bloodGroup: '',
    }
  })
})
