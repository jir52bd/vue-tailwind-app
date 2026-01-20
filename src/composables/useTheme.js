import { ref, onMounted } from 'vue'


const isDark = ref(false)


export function useTheme() {
const setTheme = (value) => {
isDark.value = value


    if (value) {
        document.documentElement.classList.add('dark')
        localStorage.setItem('theme', 'dark')
    } else {
        document.documentElement.classList.remove('dark')
        localStorage.setItem('theme', 'light')
    }
}


onMounted(() => {
    const saved = localStorage.getItem('theme')
    setTheme(saved === 'dark')
})


return { isDark, setTheme }
}