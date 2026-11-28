<template>
    <v-app class="bg-style">
        <v-container>
            <v-row justify="center" >
                <v-col cols="12" md="12">
                    <page-header title="รายชื่อผู้รับการประเมินผล" subtitle="ตรวจสอบรายชื่อและประเมินผู้รับการประเมิน" icon="mdi-clipboard-edit" color="#007fff"></page-header>
                    <v-card class="mt-3" rounded="xl" elevation="3">
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-center">ลำดับ</th>
                                    <th class="text-center">ชื่อ</th>
                                    <th class="text-center">นามสกุล</th>
                                    <th class="text-center">วันที่ออกเอกสาร</th>
                                    <th class="text-center">รอบการประเมิน</th>
                                    <th class="text-center">สถานะการประเมิน</th>
                                    <th class="text-center">ตรวจสอบผลการประเมิน</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_eva">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.fname  }}</td>
                                    <td class="text-center">{{ items.lname  }}</td>
                                    <td class="text-center">{{ formatDate(items.day_eva) }}</td>
                                    <td class="text-center">รอบที่ : {{ items.round_sys }} ปี {{ items.year_sys }}</td>
                                    <td class="text-center">
                                        <!-- <v-btn variant="outlined" @click="go(items.id_eva)" size="small" color="info" prepend-icon="mdi-pen">ดำเนินการประเมิน</v-btn> -->
                                         <v-btn class="ma-2" :prepend-icon="icon(items.status_eva)" size="small" :color="bg(items.status_eva)" variant="tonal">{{ items.status_eva === 1 ? 'รอการประเมินตนเอง':items.status_eva === 2 ? 'รอกรรมการประเมิน':'ประเมินสำเร็จ' }}</v-btn>
                                    </td>
                                    <td class="text-center">
                                        <v-btn variant="outlined" @click="go(items.id_eva)" size="small" color="info" prepend-icon="mdi-eye">ตรวจสอบ</v-btn>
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
import { api, commit, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'

const token = import.meta.client ? localStorage.getItem('token'):null

const fetch = async()=>{
    try {
        const res = await axios.get(`${commit}/show`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data
    } catch (error) {
        console.error("error get",error);
    }
}


const result = ref([])


const formatDate = (dateStr:string)=>{
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

const go = (id_eva:number) =>{
    navigateTo({path:`/Committee/Score_member/${id_eva}`})
}

const bg = (status:any)=>{
    if(status === 1)return 'error'
    if(status === 2)return 'warning'
    if(status === 3)return 'success'
}

const icon = (status:any)=>{
    if(status === 1)return 'mdi-close'
    if(status === 2)return 'mdi-clock-alert'
    if(status === 3)return 'mdi-check-circle'
}

onMounted(fetch)
</script>

<style scoped>

</style>