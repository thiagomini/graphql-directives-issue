import { Args, Int, Resolver, Query } from '@nestjs/graphql';
import { User } from './user.dto';

@Resolver(() => User)
export class UserResolver {
  @Query(() => User)
  user(@Args('id', { type: () => Int }) id: number) {
    return {
      id,
    };
  }
}
