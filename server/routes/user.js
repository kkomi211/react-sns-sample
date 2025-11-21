const express = require('express')
const router = express.Router();
const db = require("../db")
const bcrypt = require('bcrypt')

router.get("/", async (req, res) => {
    try {

    } catch (error) {
        console.log(error);

    }
})

router.get("/:userId", async (req, res) => {
    let {userId} = req.params;
    try {
        let sql = "SELECT U.*, COUNT(F.USERID) AS post FROM TBL_USER U "
                + "INNER JOIN TBL_FEED F ON U.USERID = F.USERID "
                + "WHERE U.USERID = ?"
        let [list] = await db.query(sql, [userId]);
        res.json({
            result : "success",
            info : list[0]
        })
    } catch (error) {
        console.log(error);

    }
})

router.post("/login", async (req, res) => {
    let { userId, pwd } = req.body;
    try {
        let sql = "SELECT * FROM TBL_USER WHERE USERID = ? ";
        let [list] = await db.query(sql, [userId]);
        if (list.length <= 0) {
            return (res.json({
                msg: "없는 아이디입니다",
                result: "fail"
            }))
        }

        const match = await bcrypt.compare(pwd, list[0].pwd);
        if (!match) {
            return (res.json({
                msg: "비밀번호가 다릅니다",
                result: "fail"
            }))
        }
        return (res.json({
            info: list[0],
            msg: "로그인성공!",
            result: "success"
        }))

    } catch (error) {
        console.log(error);

    }
})

router.post("/join", async (req, res) => {
    let { userId, pwd, userName } = req.body;

    try {
        const hashPwd = await bcrypt.hash(pwd, 10);
        console.log(hashPwd);
        let sql = "INSERT INTO TBL_USER(USERID, PWD, USERNAME) VALUES (?, ?, ?)";
        let result = await db.query(sql, [userId, hashPwd, userName]);

        res.json({
            result: result,
            msg: "success"
        })
    } catch (error) {
        console.log(error);

    }
})


module.exports = router;