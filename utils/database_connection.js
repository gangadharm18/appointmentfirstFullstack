const {Sequelize}=require('sequelize')

const sequelize=new Sequelize('appointmentdb', 'root', '0323', {
  host: 'localhost',
  dialect:'mysql' 
});
(async()=>{
  try {
  await Sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
})();

module.exports=sequelize;
