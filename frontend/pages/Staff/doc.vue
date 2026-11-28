<template>
    <v-app class="bg-style">
        <v-container>
            <v-row justify="center" >
                <v-col cols="12" md="12">
                    <page-header title="เอกสารหรือคู่มือการประเมิน" subtitle="ออกเอกสารประกอบการประเมิน" icon="mdi-file-pdf-box"></page-header>
                    <v-card rounded="xl" elevation="3">
                        <v-card-title>
                            <div class="d-flex align-center">
                                <v-avatar color="#647687" class="mx-3" icon="'mdi-plus'"></v-avatar>
                                <div class="text-center font-weight-bold text-title-large">เพิ่มเอกสารการประเมิน</div>
                            </div>
                        </v-card-title>
                        <v-card-text>
                            <br>
                            <v-form @submit.prevent="saveMember">
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <v-text-field label="ชื่อเอกสาร" v-model="name_doc" :error-messages="error.name_doc" rounded="lg" variant="outlined"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="12">
                                        <v-file-input label="เอกสาร" v-model="file" :error-messages="error.file" rounded="lg" variant="outlined" accept=".pdf , .docx" hint="รองรับเฉพาะไฟล์ PDF และ DOCX" persistent-hint></v-file-input>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <center>
                                            <v-btn class="text-center ma-2" type="submit" prepend-icon="mdi-content-save" color="primary">บันทึก</v-btn>
                                            <v-btn class="text-center ma-2" @click="reset()" prepend-icon="mdi-close" color="error" variant="tonal">ยกเลิก</v-btn>
                                        </center>
                                    </v-col>
                                </v-row>
                            </v-form>
                        </v-card-text>
                    </v-card>
                    <v-card class="mt-3" rounded="xl" elevation="3">
                        <div class="d-flex align-center">
                            <v-icon icon="mdi-file-pdf-box" class="mx-3"></v-icon><span class="text-title-large font-weight-bold">เอกสารหรือคู่มือการประเมิน</span>
                        </div>
                        <v-text-field label="ค้นหา" v-model="search" variant="outlined" rounded="lg" class="ma-3"></v-text-field>
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-center">ลำดับ</th>
                                    <th class="text-center">ชื่อเอกสาร</th>
                                    <th class="text-center">วันที่ออกเอกสาร</th>
                                    <th class="text-center">เอกสาร</th>
                                    <th class="text-center">จัดการ</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_doc">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.name_doc }}</td>
                                    <td class="text-center">{{ formatDate(items.day_doc) }}</td>
                                    <td class="text-center"><v-btn class="ma-2" rounded="circle" icon="mdi-eye" @click="view(items.file)" size="small" color="info" variant="tonal"></v-btn></td>
                                    <td class="text-center">
                                        <center>
                                            <v-btn class="ma-2" rounded="circle" icon="mdi-delete" @click="del(items.id_doc)" size="small" color="error" variant="tonal"></v-btn>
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
const file = ref<File | null>(null)
const dataResult = ref([])
const search = ref('')
const name_doc = ref('')

const reset = ()=>{
    name_doc.value = ''
    file.value = null
}

function validate(){
    error.value = {}
    const maxSize = 10*1024*1024
    if(!name_doc.value.trim())error.value.name_doc = 'กรุณากรอกชื่อเอกสาร'
    if(!file.value)error.value.file = 'กรุณาเลือกไฟล์เอกสาร'
    else if(file.value.size > maxSize)error.value.file = 'ไฟล์มีขนาดเกิน 10 MB'

    return Object.keys(error.value).length === 0
}

const token = import.meta.client ? localStorage.getItem('token'):null

const saveMember = async()=>{
    if(!validate())return
    const formdata = new FormData
    formdata.append('file',file.value!)
    formdata.append('name_doc',name_doc.value)
    try {
        await axios.post(`${staff}/doc/save`,formdata,{headers:{Authorization:`Bearer ${token}`}})
        
        alert('ดำเนินการสำเร็จ')
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error save",error);
        
    }
}

const fetch = async()=>{
    try {
        const res = await axios.get(`${staff}/doc/show`,{headers:{Authorization:`Bearer ${token}`}})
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
            item.name_doc.toLowerCase().includes(s)
        )
    })
})

const del = async(id_doc:number)=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        
        await axios.delete(`${staff}/doc/delete/${id_doc}`,{headers:{Authorization:`Bearer ${token}`}})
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

const view = (filename:string)=>{
    const url = new URL(`/uploads/document/${filename}`,api).href
    window.open(url,'_blank')
}

const go = (id_eva)=>{
    navigateTo({path:`/Staff/commit-eva-${id_eva}`})
}

onMounted(fetch)
</script>

<style scoped>

</style>