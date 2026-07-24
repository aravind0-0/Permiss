package ust.sdet.Response;


import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import ust.sdet.Builders.Book;

import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public record BookResponse(
        List<Book> books
) {
}
