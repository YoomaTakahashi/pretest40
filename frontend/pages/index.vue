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
                                    <div class="text-body-medium text-medium-emphasis font-weight-bold mx-2">{{ date }}</div>
                                </v-chip>
                            </ClientOnly>
                            <v-card rounded="xl" variant="outlined" color="#647687" class="pa-6 bg-white" elevation="3">
                                <v-list bg-color="transparent">
                                    <v-list-item v-for="r in roles" :key="r.title" :title="r.title" :subtitle="r.detail" prepend-icon=""></v-list-item>
                                </v-list>
                            </v-card>
                        </div>
                    </div>
                </v-col>
                <v-col cols="12" md="5" offset-md="1">
                    <v-card rounded="xl" elevation="3">
                        <v-card-title>
                            <center><v-img src="/img/logo.png" width="20" class="mt-3"></v-img></center>
                            <div class="text-center font-weight-bold text-title-large">สมัครสมาชิก</div>
                            <div class="text-center font-weight-bold text-title-large text-medium-emphasis">NTC Evaluation System</div>
                        </v-card-title>
                        <v-card-text>
                            <br>
                            <v-form @submit.prevent="saveMember">
                                <v-row>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="ชื่อ" v-model="form.fname" :error-messages="error.fname" rounded="xl" variant="outlined"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="นามสกุล" v-model="form.lname" :error-messages="error.lname" rounded="xl" variant="outlined"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="อีเมล" v-model="form.email" :error-messages="error.email" rounded="xl" variant="outlined" prepend-inner-icon="mdi-email"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="ชื่อผู้ใช้งาน" v-model="form.username" :error-messages="error.username" rounded="xl" variant="outlined" prepend-inner-icon="mdi-account-circle"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="รหัสผ่าน" v-model="form.password" :error-messages="error.password" rounded="xl" variant="outlined" prepend-inner-icon="mdi-lock" :append-icon="show ? 'mdi-eye':'mdi-eye-off'" :type="show ? 'text':'password'" @click:append-inner="show = !show"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="ยืนยันรหัสผ่าน" v-model="conP" :error-messages="error.conP" rounded="xl" variant="outlined" prepend-inner-icon="mdi-lock" :append-icon="show2 ? 'mdi-eye':'mdi-eye-off'" :type="show2 ? 'text':'password'" @click:append-inner="show2 = !show2"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-select label="ประเภทสมาชิก" v-model="form.role" :error-messages="error.role" rounded="xl" variant="outlined" prepend-inner-icon="mdi-account-group" :items="typeR"></v-select>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-file-input label="รูปภาพสมาชิก" v-model="pic_user" :error-messages="error.pic_user" rounded="xl" variant="outlined" prepend-icon="" accept=".jpg , .png" hint="รองรับเฉพาะไฟล์ PNG หรือ JPG" persistent-hint></v-file-input>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <center>
                                            <v-btn class="text-center text-white btn-style" size="large" append-icon="mdi-arrow-right" color="error">สมัครสมาชิก</v-btn>
                                        </center>
                                    </v-col>
                                </v-row>
                            </v-form>
                            <p class="text-center">หากมีบัญชีอยู่แล้ว <nuxt-link to="/" class="text-red-lighten">เข้าสู่ระบบ</nuxt-link></p>
                        </v-card-text>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api } from '~/API/base'

definePageMeta({
    layout:false
})
const error = ref<Record<string,string>>({})
const pic_user = ref<File | null>(null)
const show = ref(false)
const show2 = ref(false)
const typeR = ['ฝ่ายบุคลากร','ผู้รับการประเมินผล','กรรมการประเมิน']
const conP = ref('')
const form = ref({
    fname:'',
    lname:'',
    email:'',
    username:'',
    password:'',
    role:''
})
const emailRegex = /^[^\s]+@[^\s]+\.[^\s]{2,}$/i

function validate(){
    const f = form.value
    error.value = {}
    if(!f.fname.trim())error.value.fname = 'กรุณากรอกชื่อ'
    if(!f.lname.trim())error.value.lname = 'กรุณากรอกนามสกุล'
    if(!f.role.trim())error.value.role = 'กรุณาเลือกประเภทสมาชิก'

    if(!f.email.trim())error.value.email = 'กรุณากรอกอีเมล'
    else if(!emailRegex.test(f.email.trim()))error.value.email = 'กรุณากรอกอีเมลให้ถูกต้อง'

    if(!f.username.trim())error.value.username = 'กรุณากรอกชื่อผู้ใช้งาน'
    else if(f.username.trim().length < 4)error.value.username = 'ชื่อผู้ใช้งานต้องยาวอย่างน้อย 4 ตัวอักษร'

    if(!f.password.trim())error.value.password = 'กรุณากรอกรหัสผ่าน'
    else if(f.password.trim().length < 6)error.value.password = 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร'

    if(!conP.value.trim())error.value.conP = 'กรุณายืนยันรหัสผ่าน'
    else if(f.password.trim() !== conP.value.trim())error.value.conP = 'รหัสผ่านไม่ตรงกัน'

    return Object.keys(error.value).length === 0
}

const saveMember = async()=>{
    if(!validate())return
    const formdata = new FormData
    formdata.append('pic_user',pic_user.value!)
    formdata.append('form',JSON.stringify(form.value))
    try {
        await axios.post(`${api}/auth/regis`,formdata)
        alert('ดำเนินการสำเร็จ')
        navigateTo('/',{replace:true})
    } catch (error) {
        console.error("Error regis",error);
        
    }
}
</script>

<style scoped>

</style>