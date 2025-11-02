const Dog = require('../models/dogModel');
const chai = require('chai');
const expect = chai.expect;
const should = chai.should();
const chaiHttp = require('chai-http');
const app = require('../app');

chai.use(chaiHttp);

before((done) => {
    Dog.deleteMany({}, function(err) {});
    done();
});

after((done) => {
    Dog.deleteMany({}, function(err) {});
    done();
});

const testDog = {
    name: 'woofy',
    description: 'very active',
    adoptedStatus: false
}

describe('test dog routes', () => {

    it('/register', () => {
        chai.request(app)
        .post('/register')
        .send(testDog)
        .end((err, res) => {
            res.should.have.status(201);
            res.body.should.be.a('object');
            res.body.should.have.property('message').eql('dog created');
            done();
        })
    })

    it('/adopt', () => {
        chai.request(app)
        .post('/adopt')
        .send(testDog)
        .end((err, res) => {
            res.should.have.status(200);
            res.body.should.be.a('object');
            res.body.should.have.property('message').eql('you adopted a new dog');
            done();
        })
    })

    it('/remove', () => {
        chai.request(app)
        .delete('/delete')
        .send(testDog)
        .end((err, res) => {
            res.should.have.status(200);
            res.body.should.be.a('object');
            res.body.should.have.property('message').eql('you deleted a dog');
            done();
        })
    })

    it('/registered', () => {
        chai.request(app)
        .get('/registered')
        .end((err, res) => {
            res.should.have.status(200);
            res.body.should.be.a('object');
            res.body.should.have.property('registeredDogs');
            done();
        })
    })

    it('/adopted', () => {
        chai.request(app)
        .get('/adopted')
        .end((err, res) => {
            res.should.have.status(200);
            res.body.should.be.a('object');
            res.body.should.have.property('adoptedDogs');
            done();
        })
    })

})