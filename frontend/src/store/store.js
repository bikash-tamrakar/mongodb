import { configureStore } from "@reduxjs/toolkit"
import authreducer from "./authslice"
import postreducer from "./Postslice"


export default configureStore({
    reducer:{
        auth:authreducer,
        allpost:postreducer

    }


})