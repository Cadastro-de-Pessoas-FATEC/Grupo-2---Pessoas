'use client'
import React from "react";
import { CustomButton } from "@/components/CustomButton/CustomButton";
import { CustomContainerTitle } from "@/components/CustomContainerTitle/CustomContainerTitle";
import { CustomInput } from "@/components/CustomInput/CustomInput";
import { CustomInputView } from "@/components/CustomInputView/CustomInputView";   
import { useRouter } from 'next/navigation';

import * as Yup from "yup";

import { useFormik } from "formik";

export default function MainVisitante(){

    const router = useRouter();

    const loginFormSchema = Yup.object({
        username: Yup.string()
        .required("Campo obrigatório!")
        .min(3, "Mínimo de 3 caracteres!"),
        password: Yup.string()
        .required("Campo obrigatório!")
        .min(3, "Mínimo de 3 caracteres!")
    });

    interface ILoginForm{
        username?: string;
        password?: string;
    };

    const formik = useFormik<ILoginForm>({
        initialValues: {
            username: "", password: ""
        },
        validationSchema: loginFormSchema,

        onSubmit: async (values) => {
            try{
                const response = await fetch("http://localhost:3010/login", {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: values.username,
                        password: values.password
                    })
                })

                const data = await response.json();

                localStorage.setItem("usuarioLogado", JSON.stringify(data.usuario));

                router.push("/Conta");
                
            } catch (e) {
                console.error(e);
            }
        }
    })

    return(
        <>
            <form onSubmit={formik.handleSubmit}>
                <CustomContainerTitle title="Bem-Vindo(a)!">
                    <a href="/"><img src="/img/logo_Bem-EstarAnimal.png" alt="Logo" className="img-fluid" style={{ maxWidth: "350px", padding: "30px"}} /></a>
                    <div style={{textAlign:"left"}}>
                        <CustomInput 
                            label="E-mail | CPF | CNPJ" 
                            type="text" 
                            name="username"
                            value={formik.values.username} 
                            change={formik.handleChange}/>
                        <CustomInputView 
                            label="Senha" 
                            name="password" 
                            value={formik.values.password} 
                            change={formik.handleChange} />
                    </div>
                    <CustomButton title="FAZER LOGIN" type="submit" name="redefSenhaConta"/>
                    <br></br>
                    <br></br>
                    <p><a href="/Esq-senha" className="link-underline link-underline-opacity-0 link-underline-opacity-100-hover">Esqueceu sua senha?</a></p>
                    <p>Ainda não possui uma conta? <a href="/Cadastro" className="link-underline link-underline-opacity-0 link-underline-opacity-100-hover">Cadastrar-se</a></p>
                </CustomContainerTitle>
            </form>
        </>
    );  
}