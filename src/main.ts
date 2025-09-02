import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import App from './App.vue'
import router from './router'
import './style.css'
import { createPinia } from 'pinia'

import 'primeicons/primeicons.css'
import Editor from 'primevue/editor'
import Button from 'primevue/button'

import Slider from 'primevue/slider';
import Checkbox from 'primevue/checkbox';
import InputText from 'primevue/inputtext';
import Dropdown from 'primevue/dropdown';
import Paginator from 'primevue/paginator';
import Toast from 'primevue/toast';
import ToastService from 'primevue/toastservice';


import ConfirmDialog from 'primevue/confirmdialog'
import ConfirmationService from 'primevue/confirmationservice'
import InputGroup from 'primevue/inputgroup';
import Textarea from 'primevue/textarea';
import RadioButton from 'primevue/radiobutton';


const app = createApp(App)
const pinia = createPinia()

app.use(pinia)

app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: false
        }
    }
})

// REGISTER THE CONFIRMATION SERVICE:
app.use(ConfirmationService)
app.component('ConfirmDialog', ConfirmDialog)
app.use(ToastService);

app.use(router);

app.component('Editor', Editor)
app.component('Button', Button)
app.component('Slider', Slider)
app.component('Checkbox', Checkbox)
app.component('InputText', InputText)
app.component('Dropdown', Dropdown)
app.component('Paginator', Paginator)
app.component('Toast', Toast)
app.component('InputGroup', InputGroup);
app.component('Textarea', Textarea);
app.component('RadioButton', RadioButton);

app.mount('#app')