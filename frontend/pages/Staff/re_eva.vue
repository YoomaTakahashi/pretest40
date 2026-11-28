<template>
    <v-app class="bg-style">
        <v-container class="print-full">
            <v-row justify="center" >
                <v-col cols="12" md="12">
                    <page-header title="รายงานผู้รับการประเมิน" subtitle="ออกเอกสารรายงานรายชื่อผู้รับการประเมิน" icon="mdi-account-school" class=""></page-header>
                    <v-card class="mt-3" rounded="xl" elevation="3">
                        <div class="d-flex align-center">
                            <v-icon icon="mdi-account-school" class="ma-3"></v-icon><span class="text-title-large font-weight-bold">ผู้รับการประเมินผล</span>
                        </div>
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-center">ลำดับ</th>
                                    <th class="text-center">ชื่อ-สกุล</th>
                                    <th class="text-center">อีเมล</th>
                                    <th class="text-center">ชื่อผู้ใช้งาน</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_member">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.fname }} {{ items.lname }}</td>
                                    <td class="text-center">{{ items.email }}</td>
                                    <td class="text-center">{{ items.username }}</td>
                                </tr>
                                <tr>
                                    <td class="text-center text-body-medium text-medium-emphasis" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                </tr>
                            </tbody>
                        </v-table>
                    </v-card>
                    <center>
                        <v-btn class="text-center ma-2" variant="tonal" color="warning" @click="print()" prepend-icon="mdi-printer">พิมพ์</v-btn>
                        <v-btn class="text-center ma-2" prepend-icon="mdi-arrow-left" color="#647687" variant="outlined" to="/Staff/report">ย้อนกลับ</v-btn>
                    </center>
                </v-col>
            </v-row>
        </v-container>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'

const error = ref<Record<string,string>>({})
const pic_user = ref<File | null>(null)
const show = ref(false)
const dataResult = ref([])
const typeR = ['ผู้รับการประเมินผล']
const search = ref('')
const form = ref({
    id_member:null,
    fname:'',
    lname:'',
    email:'',
    username:'',
    password:'',
    role:''
})
const reset = ()=>{
    form.value = {
        id_member:null,
        fname:'',
        lname:'',
        email:'',
        username:'',
        password:'',
        role:''
    }
}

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

    if(!f.password){
        return Object.keys(error.value).length === 0
    }else{
        if(!f.password)error.value.password = 'กรุณากรอกรหัสผ่าน'
        else if(f.password.length < 6)error.value.password = 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร'
    }

    return Object.keys(error.value).length === 0
}

const token = import.meta.client ? localStorage.getItem('token'):null

const saveMember = async()=>{
    if(!validate())return
    const f = form.value
    const payload = {
        fname:f.fname,
        lname:f.lname,
        email:f.email,
        username:f.username,
        password:f.password,
        role:f.role,
        ...(f.password ? {password:f.password}:null)
    }
    try {
        f.id_member
        ? await axios.put(`${staff}/member/update/${f.id_member}`,payload,{headers:{Authorization:`Bearer ${token}`}})
        : await axios.post(`${staff}/member/save`,{...payload,password:f.password},{headers:{Authorization:`Bearer ${token}`}})
        
        alert('ดำเนินการสำเร็จ')
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error save",error);
        
    }
}

const fetch = async()=>{
    try {
        const res = await axios.get(`${staff}/member/showE`,{headers:{Authorization:`Bearer ${token}`}})
        dataResult.value = res.data
    } catch (error) {
        console.error("error get",error);
    }
}

const result = computed(()=>{
    if(!search.value)return dataResult.value
    const s = search.value.toLowerCase()
    return dataResult.value.filter((item:any)=>{
        return(
            item.username.toLowerCase().includes(s)
        )
    })
})

const rePw = async(items:any)=>{

    if(!confirm(`ต้องการรีเซ็ตรหัสผ่านของ ${items.fname} ${items.lname} ใช่หรือไม่`))return
    try {
        
        const res = await axios.put(`${staff}/member/resetPw/${items.id_member}`,{},{headers:{Authorization:`Bearer ${token}`}})
        alert(`รีเซ็ตรหัสผ่านของ ${items.fname} ${items.lname} รหัสผ่านชั่วคราวคือ ${res.data.tempPw}`)

    } catch (error) {
        console.error("Error reset",error);
    }

}

const edit = async(id_member:number)=>{

    try {
        
        const res = await axios.get(`${staff}/member/pick/${id_member}`,{headers:{Authorization:`Bearer ${token}`}})
        form.value = res.data

    } catch (error) {
        console.error("Error reset",error);
    }

}

const del = async(id_member:number)=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        
        await axios.delete(`${staff}/member/delete/${id_member}`,{headers:{Authorization:`Bearer ${token}`}})
        await reset()
        await fetch()

    } catch (error) {
        console.error("Error reset",error);
    }

}

const print = ()=>{
    window.print()
}

onMounted(fetch)
</script>

<style>
@media print{


    .v-main:has(.print-full){
        padding: 0 !important;
    }

    .v-main:has(.print-full) > .v-container{
        padding: 0 !important;
    }

    .print-full{
        padding: 0 !important;
        max-width: none !important;
        
    }

    .print-full .v-card{
        box-shadow: none !important;
        border-radius: 0px !important;
        width: 100% !important;
    }

    .print-full table{
        width: 100% !important;
    }
}

</style>

<style scoped>
@media print {
    tr,th{
        color: black !important;
        border: black !important;
    }

    .v-app-bar,.v-btn,.no-p{
        display: none !important;
        margin:  0 !important;
        margin-top: 0 !important;
        padding: 0 !important;
        width: 0 !important;
    }
}
</style>