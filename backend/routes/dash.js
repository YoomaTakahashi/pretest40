const express = require('express')
const db = require('../db')
const router = express.Router()
const {verifyToken,requireRole}= require('../Middleware/authmiddleware')

router.get('/staff',verifyToken,requireRole('ฝ่ายบุคลากร'),async (req,res) => {
    try {
        const [[staff]] = await db.query(`select count(*)as total from tb_member where role='ฝ่ายบุคลากร'`)
        const [[eva]] = await db.query(`select count(*)as total from tb_member where role='ผู้รับการประเมินผล'`)
        const [[commit]] = await db.query(`select count(*)as total from tb_member where role='กรรมการประเมิน'`)
        const [[evaCount]] = await db.query(`select count(*)as total from tb_eva`)
        const [[Y]] = await db.query(`select count(*)as total from tb_eva where status_eva = 3`)
        const [[N]] = await db.query(`select count(*)as total from tb_eva where status_eva != 3`)
        res.json({
            box:[
                {title:'ฝ่ายบุคลากร',value:staff.total || 0 ,color:'#647687',icon:'mdi-account-tie'},
                {title:'ผู้รับการประเมินผล',value:eva.total || 0 ,color:'#4453ae',icon:'mdi-account-school'},
                {title:'กรรมการประเมิน',value:commit.total || 0 ,color:'#007fff',icon:'mdi-account-star'},
            ],
            box2:[
                {title:'แบบประเมินทั้งหมด',value:evaCount.total || 0 ,color:'#009488',icon:'mdi-file-document-multiple'},
                {title:'แบบประเมินที่ประเมินเสร็จสิ้น',value:evaCount.total > 0 ? `${(Y.total * 100 /evaCount.total).toFixed(2)}%`:`00.00%` ,color:'error',icon:'mdi-clock-alert'},
                {title:'แบบประเมินที่ประเมินไม่เสร็จสิ้น',value:evaCount.total > 0 ? `${(N.total * 100 /evaCount.total).toFixed(2)}%`:`00.00%` ,color:'success',icon:'mdi-check-circle'},
            ]
        })
    } catch (error) {
        
    }
})

module.exports = router