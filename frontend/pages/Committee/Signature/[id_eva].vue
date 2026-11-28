<template>
    <v-app class="bg-style">
        <v-container>
            <v-row justify="center" >
                <v-col cols="12" md="12">
                    <page-header title="ยันยันการประเมิน" subtitle="ยืนยันการประเมิน" icon="mdi-file-png-box" color="#007fff"></page-header>
                    <v-card rounded="xl" elevation="3">
                        <v-card-title>
                            <div class="d-flex align-center">
                                <v-avatar color="#007fff" class="ma-3" icon="mdi-plus"></v-avatar>
                                <div class="text-center font-weight-bold text-title-large">ยืนยันการประเมิน</div>
                            </div>
                        </v-card-title>
                        <v-card-text>
                            <br>
                            <v-form v-if="!result.signature" @submit.prevent="saveMember">
                                <v-row>
                                    <!-- <v-col cols="12" md="12">
                                        <v-text-field label="ชื่อเอกสาร" v-model="name_doc" :error-messages="error.name_doc" rounded="lg" variant="outlined"></v-text-field>
                                    </v-col> -->
                                    <v-col cols="12" md="12">
                                        <v-file-input label="เอกสาร" v-model="file" :error-messages="error.file" rounded="lg" variant="outlined" accept=".png , .jpg" hint="รองรับเฉพาะไฟล์ PNG และ JPG" persistent-hint></v-file-input>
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
                            <v-card v-else class="mt-3" rounded="xl" elevation="3">
                                <div class="d-flex align-center">
                                    <v-icon icon="mdi-file-pdf-box" class="ma-3"></v-icon><span class="text-title-large font-weight-bold">ลายเซ็นที่แนบ</span>
                                </div>
                                <v-table hover>
                                    <thead>
                                        <tr>
                                            <th class="text-center">ลำดับ</th>
                                            <th class="text-center">ชื่อเอกสาร</th>
                                            <th class="text-center">เอกสาร</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td class="text-center">{{ 1 }}</td>
                                            <td class="text-center">{{ result.signature }}</td>
                                            <!-- <td class="text-center"></td> -->
                                            <td class="text-center">
                                                <center>
                                                    <v-btn class="ma-2" rounded="circle" icon="mdi-eye" @click="view(result.signature)" size="small" color="info" variant="tonal"></v-btn>
                                                    <v-btn class="ma-2" rounded="circle" icon="mdi-delete" @click="del()" size="small" color="error" variant="tonal"></v-btn>
                                                </center>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td class="text-center text-body-medium text-medium-emphasis" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                        </tr>
                                    </tbody>
                                </v-table>
                            </v-card>
                        </v-card-text>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, staff,commit } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'

const error = ref<Record<string,string>>({})
const file = ref<File | null>(null)
const id_eva = useRoute().params.id_eva

const reset = ()=>{
    file.value = null
}

function validate(){
    error.value = {}
    const maxSize = 10*1024*1024
    if(!file.value)error.value.file = 'กรุณาเลือกไฟล์เอกสาร'
    else if(file.value.size > maxSize)error.value.file = 'ไฟล์มีขนาดเกิน 10 MB'

    return Object.keys(error.value).length === 0
}

const token = import.meta.client ? localStorage.getItem('token'):null

const saveMember = async()=>{
    if(!validate())return
    const formdata = new FormData
    formdata.append('file',file.value!)
    try {
        await axios.post(`${commit}/signature/save/${id_eva}`,formdata,{headers:{Authorization:`Bearer ${token}`}})
        
        alert('ดำเนินการสำเร็จ')
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error save",error);
        
    }
}

const fetch = async()=>{
    try {
        const res = await axios.get(`${commit}/signature/show/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data
    } catch (error) {
        console.error("error get",error);
    }
}

const result =ref([])

const del = async()=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        
        await axios.delete(`${commit}/signature/delete/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        await reset()
        await fetch()

    } catch (error) {
        console.error("Error reset",error);
    }

}



const view = (file:string)=>{
    const url = new URL(`/uploads/signature/${file}`,api).href
    window.open(url,'_blank')
}



onMounted(fetch)
</script>

<style scoped>

</style>