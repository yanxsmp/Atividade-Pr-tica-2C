var express = require("express");
var router = express.Router();
const { body, validationResult } = require("express-validator");
 
router.get("/", function(req, res) {
    res.render("pages/index", {
        erros: null,
        valores: {
            nome: "",
            cpf: "",
            valorCompra: ""
        },
        retorno: null
    });
});
 
router.post(
    "/index",
 
    body("nome")
        .isLength({ min: 3 })
        .withMessage("Nome deve ter no mínimo 3 caracteres"),
 
    body("cpf")
        .isLength({ min: 11, max: 11 })
        .isNumeric()
        .withMessage("CPF deve conter 11 números"),
 
    body("valorCompra")
        .isFloat({ gt: 0 })
        .withMessage("Valor da compra deve ser maior que zero"),
 
    function(req, res) {
 
        const erros = validationResult(req);
 
        if (!erros.isEmpty()) {
            return res.render("pages/index", {
                erros: erros,
                valores: req.body,
                retorno: null
            });
        }
 
        let valor = parseFloat(req.body.valorCompra);
        let percentual = 0;
 
        if (valor <= 100) {
            percentual = 2;
        } else if (valor <= 500) {
            percentual = 7;
        } else if (valor <= 1500) {
            percentual = 12;
        } else {
            percentual = 18;
        }
 
        let valorDesconto = valor * (percentual / 100);
        let valorFinal = valor - valorDesconto;
 
        let retorno = {
            nome: req.body.nome,
            cpf: req.body.cpf,
            valorCompra: valor,
            percentual: percentual,
            valorDesconto: valorDesconto,
            valorFinal: valorFinal
        };
 
        return res.render("pages/index", {
            erros: null,
            valores: req.body,
            retorno: retorno
        });
    }
);
 
module.exports = router;