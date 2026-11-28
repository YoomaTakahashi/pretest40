<template>
    <v-app class="bg-style">
        <v-container>
            <v-row justify="center" >
                <v-col cols="12" md="12">
                    <page-header title="จัดการหัวข้อการประเมิน" subtitle="จัดการหัวข้อการประเมิน" icon="mdi-format-list-bulleted"></page-header>
                    <v-card rounded="xl" elevation="3">
                        <v-card-title>
                            <div class="d-flex align-center">
                                <v-avatar color="#647687" class="ma-3" :icon="form.id_topic ? 'mdi-pencil':'mdi-plus'"></v-avatar>
                                <div class="text-center font-weight-bold text-title-large">{{ form.id_topic ? 'แก้ไขข้อมูลหัวข้อการประเมิน':'เพิ่มข้อมูลหัวข้อการประเมิน' }}</div>
                            </div>
                        </v-card-title>
                        <v-card-text>
                            <br>
                            <v-form @submit.prevent="saveMember">
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <v-text-field label="ชื่อหัวข้อการประเมิน" v-model="form.name_topic" :error-messages="error.name_topic" rounded="lg" variant="outlined"></v-text-field>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <center>
                                            <v-btn class="text-center ma-2" type="submit" prepend-icon="mdi-content-save" color="primary">{{form.id_topic ? 'อัปเดต':'บันทึก'}}</v-btn>
                                            <v-btn class="text-center ma-2" @click="reset()" prepend-icon="mdi-close" color="error" variant="tonal">ยกเลิก</v-btn>
                                        </center>
                                    </v-col>
                                </v-row>
                            </v-form>
                        </v-card-text>
                    </v-card>
                    <v-card class="mt-3" rounded="xl" elevation="3">
                        <div class="d-flex align-center">
                            <v-icon icon="mdi-format-list-bulleted" class="ma-3"></v-icon><span class="text-title-large font-weight-bold">หัวข้อการประเมิน</span>
                        </div>
                        <v-text-field label="ค้นหา" v-model="search" variant="outlined" rounded="lg" class="ma-3"></v-text-field>
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-center">ลำดับ</th>
                                    <th class="text-center">หัวข้อการประเมิน</th>
                                    <th class="text-center">จัดการ</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_topic">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.name_topic }}</td>
                                    <td class="text-center">
                                        <center>
                                            <v-btn class="ma-2" rounded="circle" icon="mdi-pencil" @click="edit(items)" size="small" color="warning" variant="tonal"></v-btn>
                                            <v-btn class="ma-2" rounded="circle" icon="mdi-delete" @click="del(items.id_topic)" size="small" color="error" variant="tonal"></v-btn>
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
const dataResult = ref([])
const search = ref('')
const form = ref({
    id_topic:null,
    name_topic:''
})
const reset = ()=>{
    form.value = {
        id_topic:null,
        name_topic:''
    }
}

const emailRegex = /^[^\s]+@[^\s]+\.[^\s]{2,}$/i

function validate(){
    const f = form.value
    error.value = {}
    if(!f.name_topic.trim())error.value.name_topic = 'กรุณากรอกชื่อหัวข้อการประเมิน'

    return Object.keys(error.value).length === 0
}

const token = import.meta.client ? localStorage.getItem('token'):null

const saveMember = async()=>{
    if(!validate())return
    const f = form.value
    try {
        f.id_topic
        ? await axios.put(`${staff}/topic/update/${f.id_topic}`,f,{headers:{Authorization:`Bearer ${token}`}})
        : await axios.post(`${staff}/topic/save`,f,{headers:{Authorization:`Bearer ${token}`}})
        
        alert('ดำเนินการสำเร็จ')
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error save",error);
        
    }
}

const fetch = async()=>{
    try {
        const res = await axios.get(`${staff}/topic/show`,{headers:{Authorization:`Bearer ${token}`}})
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
            item.name_topic.toLowerCase().includes(s)
        )
    })
})

const edit = async(item:any)=>{

    form.value = {...item}
}

const del = async(id_topic:number)=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        
        await axios.delete(`${staff}/topic/delete/${id_topic}`,{headers:{Authorization:`Bearer ${token}`}})
        await reset()
        await fetch()

    } catch (error) {
        console.error("Error reset",error);
    }

}

onMounted(fetch)
</script>

<style scoped>

</style>