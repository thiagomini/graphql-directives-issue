import { Directive, Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Directive('@isPublic')
  @Field((type) => Int)
  id: number;

  @Directive('@deprecated(reason: "Test")')
  @Field({ nullable: true })
  name?: string;
}
