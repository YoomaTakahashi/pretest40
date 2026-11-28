<template>
    <v-app class="bg-style">
        <v-container>
            <v-row justify="center" >
                <v-col cols="12" md="12">
                    <page-header title="จัดการรอบการประเมิน" subtitle="จัดการรอบการประเมิน" icon="mdi-clock-edit"></page-header>
                    <v-card rounded="xl" elevation="3">
                        <v-card-title>
                            <div class="d-flex align-center">
                                <v-avatar color="#647687" class="mx-3" :icon="form.id_sys ? 'mdi-pencil':'mdi-plus'"></v-avatar>
                                <div class="text-center font-weight-bold text-title-large">{{ form.id_sys ? 'แก้ไขข้อมูลรอบการประเมิน':'เพิ่มข้อมูลรอบการประเมิน' }}</div>
                            </div>
                        </v-card-title>
                        <v-card-text>
                            <br>
                            <v-form @submit.prevent="saveMember">
                                <v-row>
                                    
                                    <v-col cols="12" md="6">
                                        <v-text-field label="วันที่เปิดรอบการประเมิน" v-model="form.day_open" :error-messages="error.day_open" rounded="lg" variant="outlined" type="date"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="วันที่ปิดรอบการประเมิน" v-model="form.day_out" :error-messages="error.day_out" rounded="lg" variant="outlined" type="date"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="รอบการประเมิน" v-model="form.round_sys" :error-messages="error.round_sys" rounded="lg" variant="outlined" type="number"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="ปีการประเมิน" v-model="form.year_sys" :error-messages="error.year_sys" rounded="lg" variant="outlined" type="number"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="12">
                                        <v-select label="สถานะรอบการประเมิน" v-model="form.status_sys" :error-messages="error.status_sys" rounded="lg" variant="outlined" :items="[{title:'เปิดการประเมิน',value:'y'},{title:'ปิดการประเมิน',value:'n'}]"></v-select>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <center>
                                            <v-btn class="text-center ma-2" type="submit" prepend-icon="mdi-content-save" color="primary">{{form.id_sys ? 'อัปเดต':'บันทึก'}}</v-btn>
                                            <v-btn class="text-center ma-2" @click="reset()" prepend-icon="mdi-close" color="error" variant="tonal">ยกเลิก</v-btn>
                                        </center>
                                    </v-col>
                                </v-row>
                            </v-form>
                        </v-card-text>
                    </v-card>
                    <v-card class="mt-3" rounded="xl" elevation="3">
                        <div class="d-flex align-center">
                            <v-icon icon="mdi-clock" class="mx-3"></v-icon><span class="text-title-large font-weight-bold">รอบการประเมิน</span>
                        </div>
                        <!-- <v-text-field label="ค้นหา" v-model="search" variant="outlined" rounded="lg" class="ma-3"></v-text-field> -->
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-center">ลำดับ</th>
                                    <th class="text-center">วันที่เปิดรอบการประเมิน</th>
                                    <th class="text-center">วันที่ปิดรอบการประเมิน</th>
                                    <th class="text-center">รอบการประเมิน</th>
                                    <th class="text-center">ปีการประเมิน</th>
                                    <th class="text-center">สถานะรอบการประเมิน</th>
                                    <th class="text-center">จัดการ</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_sys">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ formatDate(items.day_open) }}</td>
                                    <td class="text-center">{{ formatDate(items.day_out) }}</td>
                                    <td class="text-center">{{ items.round_sys }}</td>
                                    <td class="text-center">{{ items.year_sys }}</td>
                                    <td class="text-center">{{ items.status_sys === 'y' ? 'เปิดการประเมิน':'ปิดการประเมิน' }}</td>
                                    <td class="text-center">
                                        <center>
                                            <v-btn class="ma-2" rounded="circle" icon="mdi-pencil" @click="edit(items)" size="small" color="warning" variant="tonal"></v-btn>
                                            <v-btn class="ma-2" rounded="circle" icon="mdi-delete" @click="del(items.id_sys)" size="small" color="error" variant="tonal"></v-btn>
                                        </center>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="text-center text-body-medium text-medium-emphasis" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                </tr>
                            </tbody>
                        </v-table>
                    </v-card>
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
const result = ref([])
const topics = ref([])
const search = ref('')
const form = ref({
    id_sys:null,
    day_open:'',
    day_out:'',
    round_sys:'',
    year_sys:'',
    status_sys:'',
})
const reset = ()=>{
    form.value = {
        id_sys:null,
        day_open:'',
        day_out:'',
        round_sys:'',
        year_sys:'',
        status_sys:'',
    }
}

const emailRegex = /^[^\s]+@[^\s]+\.[^\s]{2,}$/i

function validate(){
    const f = form.value
    error.value = {}
    if(!f.day_open)error.value.day_open = 'กรุณากรอกวันที่เปิดรอบการประเมิน'
    if(!f.day_out)error.value.day_out = 'กรุณากรอกวันที่ปิดรอบการประเมิน'
    if(!f.round_sys)error.value.round_sys = 'กรุณากรอกรอบการประเมิน'
    if(!f.year_sys)error.value.year_sys = 'กรุณากรอกปีการประเมิน'
    if(!f.status_sys)error.value.status_sys = 'กรุณาเลือกสถานะรอบการประเมิน'

    return Object.keys(error.value).length === 0
}

const token = import.meta.client ? localStorage.getItem('token'):null

const saveMember = async()=>{
    if(!validate())return
    const f = form.value
    try {
        f.id_sys
        ? await axios.put(`${staff}/system/update/${f.id_sys}`,f,{headers:{Authorization:`Bearer ${token}`}})
        : await axios.post(`${staff}/system/save`,f,{headers:{Authorization:`Bearer ${token}`}})
        
        alert('ดำเนินการสำเร็จ')
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error save",error);
        
    }
}

const fetch = async()=>{
    try {
        const res2 = await axios.get(`${staff}/system/show`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res2.data
    } catch (error) {
        console.error("error get",error);
    }
}

// const result = computed(()=>{
//     if(!search.value)return dataResult.value
//     const s = search.value.toLowerCase()
//     return dataResult.value.filter((item:any)=>{
//         return(
//             item.name_indicate.toLowerCase().includes(s)
//         )
//     })
// })

const edit = async(item:any)=>{

    form.value = {...item}
}

const del = async(id_sys:number)=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        
        await axios.delete(`${staff}/system/delete/${id_sys}`,{headers:{Authorization:`Bearer ${token}`}})
        await reset()
        await fetch()

    } catch (error) {
        console.error("Error reset",error);
    }

}

const formatDate = (dateStr:string)=>{
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

onMounted(fetch)
</script>

<style scoped>

</style>