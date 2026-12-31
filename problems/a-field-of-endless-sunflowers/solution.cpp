#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;

    vector<int> digits(a.size() + b.size());
    for (size_t i = 0; i < a.size(); i++)
        for (size_t j = 0; j < b.size(); j++) digits[i + j + 1] += (a[i] - '0') * (b[j] - '0');
    for (size_t place = digits.size() - 1; place > 0; place--) {
        digits[place - 1] += digits[place] / 10;
        digits[place] %= 10;
    }

    size_t start = 0;
    while (start + 1 < digits.size() && digits[start] == 0) start++;
    for (size_t place = start; place < digits.size(); place++) cout << digits[place];
    cout << '\n';
}
