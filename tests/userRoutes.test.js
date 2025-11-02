const chai = require('chai');
const expect = chai.expect;
const should = chai.should();
const chaiHttp = require('chai-http');
const app = require('../app');

chai.use(chaiHttp);

describe('test user routes', () => {

    it('/signup', (done) => {
        chai.request(app)
        .post('/signup')
        .end((err, res) => {
            res.should.have.status(201);
            res.body.should.be.a('obejct');
            const actualVal = res.body.message;
            expect(actualVal).to.be.equal('user created successfully');
            done();
        });
    })

    it('/login', () => {
        chai.request(app)
        .post('/login')
        .end((err, res) => {
            res.should.have.status(201);
            res.body.should.be.a('obejct');
            const actualVal = res.body.message;
            expect(actualVal).to.be.equal('you are logged in');
            done();
        });
    })

})