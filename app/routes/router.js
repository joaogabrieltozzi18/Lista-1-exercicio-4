const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.get("/", (req, res) => {

    res.render("pages/index", {

        erros: null,
        resultado: null,
        valores: {
            nota1: "",
            nota2: ""
        }

    });

});

router.post("/classificar",

  

    body("nota1")
        .isFloat({ min: 0, max: 10 })
        .withMessage("Digite uma nota entre 0 e 10."),

    body("nota2")
        .isFloat({ min: 0, max: 10 })
        .withMessage("Digite uma nota entre 0 e 10."),

    (req, res) => {


        const errors = validationResult(req);

       
        if (!errors.isEmpty()) {

            return res.render("pages/index", {

                erros: errors,

                resultado: null,

                valores: req.body

            });

        }

      

        let nota1 = parseFloat(req.body.nota1);

        let nota2 = parseFloat(req.body.nota2);

      

        let media = (nota1 + nota2) / 2;

        let conceito = "";

      
        if (media > 9 && media <= 10) {
            conceito = "A";
        } else if (media > 7.5 && media <= 9) {
            conceito = "B";
        } else if (media > 6 && media <= 7.5) {
            conceito = "C";
        } else if (media > 4 && media <= 6) {
            conceito = "D";
        } else {
            conceito = "E";
        }

       
        let objJson = {

            nota1: nota1.toFixed(1),

            nota2: nota2.toFixed(1),

            media: media.toFixed(1),

            conceito: conceito

        };

       
        
        return res.render("pages/index", {

            erros: null,

            resultado: objJson,

            valores: req.body

        });

    }

);

module.exports = router;