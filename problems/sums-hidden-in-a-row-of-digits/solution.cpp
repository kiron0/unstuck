#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

string add(const string& a, const string& b) {
    string sum;
    int carry = 0;
    for (size_t i = 0; i < max(a.size(), b.size()) || carry; i++) {
        if (i < a.size()) carry += a[a.size() - 1 - i] - '0';
        if (i < b.size()) carry += b[b.size() - 1 - i] - '0';
        sum += char('0' + carry % 10);
        carry /= 10;
    }
    reverse(sum.begin(), sum.end());
    return sum;
}

int main() {
    string digits;
    cin >> digits;
    size_t n = digits.size();
    int ways = 0;
    for (size_t first = 1; first < n; first++) {
        for (size_t second = first + 1; second < n; second++) {
            string a = digits.substr(0, first), b = digits.substr(first, second - first);
            if ((a.size() > 1 && a[0] == '0') || (b.size() > 1 && b[0] == '0')) continue;
            size_t place = second;
            while (place < n) {
                string sum = add(a, b);
                if (digits.compare(place, sum.size(), sum) != 0) break;
                place += sum.size();
                a = b;
                b = sum;
            }
            if (place == n) ways++;
        }
    }
    cout << ways << "\n";
}
