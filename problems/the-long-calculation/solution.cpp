#include <bits/stdc++.h>
using namespace std;

const long long wheels = 1'000'003;

int main() {
    string line;
    cin >> line;
    line += ')';

    vector<long long> numbers;
    vector<char> signs{'('};
    auto work = [&] {
        long long right = numbers.back();
        numbers.pop_back();
        long long& left = numbers.back();
        if (signs.back() == '+') left += right;
        if (signs.back() == '-') left -= right;
        if (signs.back() == '*') left *= right;
        left %= wheels;
        signs.pop_back();
    };

    for (size_t i = 0; i < line.size(); i++) {
        char item = line[i];
        if (isdigit(item)) {
            long long number = item - '0';
            while (isdigit(line[i + 1])) number = 10 * number + line[++i] - '0';
            numbers.push_back(number);
        } else if (item == '(') {
            signs.push_back(item);
        } else if (item == ')') {
            while (signs.back() != '(') work();
            signs.pop_back();
        } else {
            while (signs.back() == '*' || (item != '*' && signs.back() != '(')) work();
            signs.push_back(item);
        }
    }
    cout << (numbers[0] % wheels + wheels) % wheels << '\n';
}
