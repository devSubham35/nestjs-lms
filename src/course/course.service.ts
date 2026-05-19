import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Course } from './schema/course.schema';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseService {

  constructor(@InjectModel(Course.name) private courseModel: Model<Course>) { }

  async create(createCourseDto: CreateCourseDto) {
    return await this.courseModel.create({
      title: createCourseDto.title,
      description: createCourseDto.description,
      level: createCourseDto.level,
      price: createCourseDto.price,
    })
  }

  async findAll() {
    return await this.courseModel.find({
      isDeleted: false
    })
  }

  async findOne(id: string) {
    return await this.courseModel.findOne({
      _id: id,
      isDeleted: false,
    });
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    return await this.courseModel.updateOne(
      { _id: id },
      { $set: updateCourseDto }
    )
  }

  async remove(id: string) {
    return await this.courseModel.updateOne(
      { _id: id },
      { $set: { isDeleted: true } }
    )
  }
}
