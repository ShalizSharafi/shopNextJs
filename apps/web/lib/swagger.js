import {createSwaggerSpec} from 'next-swagger-doc'

//specifications
export const getApiDocs = async () =>{
       const swaggerSpec = createSwaggerSpec({
              apiFolder : 'app/api',
              autoDoc: true,
              definition:{
                     openai : '3.0.0.',
                     info:{
                            title : 'Rhode Shop API',
                            version : '1.0.0',
                            description :'API documentation for the Rhode Shop project'
                     }
              }
       })

       return swaggerSpec
}

//info defines the title, version, and description shown in Swagger UI.