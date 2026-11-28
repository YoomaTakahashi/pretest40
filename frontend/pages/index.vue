<template>
    <v-app class="bg-style">
        <v-container>
            <v-row justify="center" align="center">
                <v-col cols="12" md="6">
                    <div>
                        <div class="text-center text-md-start">
                            <div class="logo-box mb-6 mx-auto mx-md-0">
                                <div class="logo-ring"></div>
                                <v-sheet width="150" height="150" class="d-flex justify-center align-center" rounded="circle" elevation="3">
                                    <v-img src="/img/logo.png" width="150" height="150"></v-img>
                                </v-sheet>
                            </div>
                            <div class="text-display-small font-weight-bold mb-2">
                                <span class="text-blue-grey-darken-3">วิทยาลัยเทคนิค</span><span class="text-red-lighten-2">น่าน</span>
                            </div>
                            <div class="text-medium-emphasis text-body-medium mb-3">NTC Evaluation System - ระบบประเมินบุคลากร</div>
                            <ClientOnly>
                                <v-chip size="x-large" variant="flat" elevation="3" color="white" class="mb-6">
                                    <v-icon icon="mdi-circle" color="success" size="small" class="blink mx-2"></v-icon>
                                    <div class="text-title-large text-black font-weight-bold mx-2">{{ time }}</div>
                                    <div class="text-body-medium text-grey text-medium-emphasis mx-2">{{ date }}</div>
                                </v-chip>
                            </ClientOnly>
                            <v-card rounded="xl" variant="outlined" color="#647687" class="pa-6 bg-white d-none d-md-block" elevation="3">
                                <v-list bg-color="transparent">
                                    <v-list-item v-for="r in roles" :key="r.title" :title="r.title" :subtitle="r.detail" :prepend-icon="r.icon" class="px-0 text-black"></v-list-item>
                                </v-list>
                            </v-card>
                        </div>
                    </div>
                </v-col>
                <v-col cols="12" md="5" offset-md="1">
                    <v-card rounded="xl" elevation="3" class="pa-8">
                        <v-chip color="info" variant="tonal"prepend-inner-icon="mdi-clock-outline" size="small" class="mb-2">{{ greeting }}</v-chip>
                        <div class="d-flex align-center mb-2">
                            <v-img src="/img/logo.png" max-width="36" height="36"></v-img>
                            <div class="text-title-large font-weight-bold">เข้าสู่ระบบ</div>
                        </div>
                        <div class="text-medium-emphasis">กรุณาเข้าสู่ระบบเพื่อใช้</div>
                        <v-alert density="compact" variant="tonal" type="error" class="my-4 shake" v-if="error">{{ error }}</v-alert>
                        <v-form @submit.prevent="login" class="mt-3">
                            <v-row>
                                <v-col cols="12" md="12">
                                    <v-text-field label="ชื่อผู้ใช้งาน" v-model="username"  rounded="lg" variant="outlined"prepend-inner-icon="mdi-account-circle"></v-text-field>
                                </v-col>
                                <v-col cols="12" md="12">
                                    <v-text-field label="รหัสผ่าน" v-model="password"  rounded="lg" variant="outlined"prepend-inner-icon="mdi-lock" :append-inner-icon="show ? 'mdi-eye':'mdi-eye-off'" :type="show ? 'text':'password'" @click:append-inner="show = !show"></v-text-field>
                                </v-col>
                                <v-col cols="12" md="12">
                                    <v-select label="ประเภทสมาชิก" v-model="role"  rounded="lg" variant="outlined"prepend-inner-icon="mdi-account-group" :items="typeR"></v-select>
                                </v-col>
                                <v-col cols="12" md="12">
                                    <v-checkbox label="จดจำฉัน" v-model="remember" variant="outlined" hide-details density="compact"></v-checkbox>
                                </v-col>
                            </v-row>
                            <v-row>
                                <v-col cols="12" md="12">
                                    <center>
                                        <v-btn class="text-center text-white btn-style" block size="large" append-inner-icon="mdi-arrow-right" type="submit" color="error">เข้าสู่ระบบ</v-btn>
                                    </center>
                                </v-col>
                            </v-row>
                        </v-form>
                        <p class="text-center">หากไม่มีบัญชีอยู่ <nuxt-link to="/regis" class="text-red-lighten-2">สมัครสมาชิก</nuxt-link></p>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import auth from '~/API/auth'
import { api } from '~/API/base'

definePageMeta({
    layout:false
})
const error = ref('')
const pic_user = ref<File | null>(null)
const show = ref(false)
const remember = ref(false)
const typeR = ['ฝ่ายบุคลากร','ผู้รับการประเมินผล','กรรมการประเมิน']
const username = ref('')
const password = ref('')
const role = ref('')

const roles = [
    {title:'ฝ่ายบุคลากร',detail:'จัดการการประเมินเช่น หัวข้อ ตัวชี้วัด รอบและแบบประเมิน',icon:'mdi-account-tie'},
    {title:'ผู้รับการประเมินผล',detail:'ประเมินตนเอง แนบหลักฐานประกอบการประเมิน',icon:'mdi-account-school'},
    {title:'กรรมการประเมิน',detail:'ประเมินผู้รับการประเมินผล แนบลายเซ็น',icon:'mdi-account-star'},
]

const now = ref(new Date())

let timer:any

onMounted(()=>{

    timer = setInterval(()=>(now.value = new Date()),1000)

    const saved = localStorage.getItem('saveUser')

    if(saved){
        username.value = saved
        remember.value = true
    }

})

const time = computed(()=>now.value.toLocaleTimeString('th-TH'))
const date = computed(()=>now.value.toLocaleDateString('th-TH',{weekday:'long',day:'numeric',month:'short',year:'numeric'}))

onUnmounted(()=>clearInterval(timer))

const greeting = computed(()=>{

    const h = now.value.getHours()
    if(h < 12)return 'สวัสดีตอนเช้า'
    if(h < 17)return 'สวัสดีตอนบ่าย'
    if(h < 20)return 'สวัสดีตอนเย็น'
    return 'สวัสดียามค่ำ'

})

const login = async()=>{
    try {
        const res = await auth.login({
            username:username.value,
            password:password.value,
            role:role.value
        })
        localStorage.setItem('token',res.data.token)

        if(remember.value)localStorage.setItem('saveUser',username.value)
        else localStorage.removeItem('saveUser')

        if(res.data.statusPw)localStorage.setItem('statusPw','n')
        else localStorage.removeItem('statusPw')

        if(res.data.statusPw)return navigateTo('/Evaluatee/changePw')

        alert('ดำเนินการสำเร็จ')
        const useRole = res.data.role
        if(useRole === 'ฝ่ายบุคลากร')useRouter().push('/Staff')
        if(useRole === 'ผู้รับการประเมินผล')useRouter().push('/Evaluatee')
        if(useRole === 'กรรมการประเมิน')useRouter().push('/Committee')
    } catch (err:any) {
        console.error("Error login",err);
        error.value = err.response?.data?.message || 'เข้าสู่ระบบไม่สำเร็จ'
        
    }
}
</script>

<style scoped>

</style>