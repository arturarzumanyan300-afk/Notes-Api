import swaggerJsdoc from "swagger-jsdoc";


const options = {
  definition:{
    openapi:"3.0.0",
    info:{
      title:"Notes Api",
      version:"1.0.0",
      description:"Api for notes management",
    },
      servers:[
      {
        url:"http://localhost:3000"
      }
    ],
    components:{
      securitySchemes:{
        bearerAuth:{
          type:"http",
          scheme:"bearer",
          bearerFormat:"JWT"
        }
      }
    }
  },

  apis:[
    "./modules/**/*.routes.ts"
  ]
};


export const swaggerSpec = swaggerJsdoc(options);