package com.facturadorol.controller;
import com.facturadorol.model.UserAccount;
import com.facturadorol.repository.UserRepository;
import com.facturadorol.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController @RequestMapping("/api/auth") @CrossOrigin
public class AuthController {
    private final UserRepository repo;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authManager;
    public AuthController(UserRepository repo, PasswordEncoder encoder, JwtUtil jwtUtil, AuthenticationManager authManager){ this.repo = repo; this.encoder = encoder; this.jwtUtil = jwtUtil; this.authManager = authManager; }
    @PostMapping("/register") public ResponseEntity<?> register(@RequestBody Map<String,String> body){
        String username = body.get("username"), password = body.get("password");
        if(username==null||password==null) return ResponseEntity.badRequest().body(Map.of("message","username and password required"));
        if(repo.findByUsername(username).isPresent()) return ResponseEntity.badRequest().body(Map.of("message","username exists"));
        UserAccount u = new UserAccount(); u.setUsername(username); u.setPassword(encoder.encode(password)); u.setRole("ROLE_USER"); repo.save(u); return ResponseEntity.ok(Map.of("message","registered"));
    }
    @PostMapping("/login") public ResponseEntity<?> login(@RequestBody Map<String,String> body){
        String username = body.get("username"), password = body.get("password");
        try{ authManager.authenticate(new UsernamePasswordAuthenticationToken(username, password)); String token = jwtUtil.generateToken(username); return ResponseEntity.ok(Map.of("token", token)); }catch(Exception e){ return ResponseEntity.status(401).body(Map.of("message","invalid credentials")); }
    }
}
