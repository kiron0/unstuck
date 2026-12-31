#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string code;
    int q;
    cin >> code >> q;
    vector<long long> places(q);
    for (long long &place : places) cin >> place;
    long long last = *max_element(places.begin(), places.end());

    vector<long long> lengths;
    long long length = 0;
    for (char sign : code) {
        length = isalpha((unsigned char)sign) ? length + 1 : length * (sign - '0');
        lengths.push_back(length);
        if (length >= last) break;
    }

    for (long long place : places) {
        size_t i = lengths.size() - 1;
        while (!isalpha((unsigned char)code[i]) || lengths[i] != place) {
            if (!isalpha((unsigned char)code[i])) place = (place - 1) % lengths[i - 1] + 1;
            i--;
        }
        cout << code[i];
    }
    cout << '\n';
}
